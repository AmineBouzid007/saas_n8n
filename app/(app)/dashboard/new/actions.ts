"use server";

import { getUser } from "@/lib/auth";
import { submitToN8n } from "@/lib/n8n/submit";
import { checkPhoto, productFieldsSchema } from "@/lib/validation/product";

export type SubmitActionResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };

const text = (data: FormData, key: string) => {
  const v = data.get(key);
  return typeof v === "string" ? v : "";
};

export async function submitProductAction(data: FormData): Promise<SubmitActionResult> {
  const user = await getUser();
  if (!user) return { ok: false, error: "Please sign in again." };

  const parsed = productFieldsSchema.safeParse({
    productName: text(data, "productName"),
    description: text(data, "description"),
    specs: text(data, "specs"),
    language: text(data, "language"),
    productLink: text(data, "productLink"),
    targetCountry: text(data, "targetCountry"),
    salesChannel: text(data, "salesChannel"),
    sellingPrice: text(data, "sellingPrice"),
    advertisingBudget: text(data, "advertisingBudget"),
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
  }

  const photo = data.get("photo");
  const file = photo instanceof File ? photo : null;
  const photoError = checkPhoto(file);
  if (photoError || !file) return { ok: false, error: photoError ?? "Add a product photo.", fieldErrors: { photo: photoError ?? "Add a product photo." } };

  const result = await submitToN8n(parsed.data, file, user.id);
  return result.ok ? { ok: true } : { ok: false, error: result.error };
}
