import "server-only";
import { getN8nFormUrl } from "@/lib/env";
import type { ProductFields } from "@/lib/validation/product";

/**
 * Adapter for the existing n8n "Product launch pack" form trigger.
 *
 * n8n form triggers are not a documented API. A browser posts multipart data whose input names
 * are, as far as we know, "field-0", "field-1", ... in the order the fields are defined in the
 * node. That is NOT verified against the real instance. Run `node scripts/test-n8n-form.mjs`
 * to print the real names, and change them here if they differ. This is the only file to edit.
 *
 * Order of the node's fields (copied from the workflow):
 */
const FIELD_NAME = {
  productName: "field-0", //        Product name (required)
  description: "field-1", //        Description
  specs: "field-2", //              Specs
  language: "field-3", //           Language (fr / ar / derja)
  productLink: "field-4", //        Product link
  targetCountry: "field-5", //      Target country
  salesChannel: "field-6", //       Sales channel
  sellingPrice: "field-7", //       Selling price
  advertisingBudget: "field-8", //  Advertising budget
  photo: "field-9", //              Photo (file, required)
} as const;

export type SubmitResult = { ok: true } | { ok: false; error: string };

const TIMEOUT_MS = 45_000;

export async function submitToN8n(fields: ProductFields, photo: File, userId: string): Promise<SubmitResult> {
  const base = getN8nFormUrl();
  if (!base) return { ok: false, error: "The analysis service is not connected yet." };

  let url: URL;
  try {
    url = new URL(base);
  } catch {
    return { ok: false, error: "The analysis service address is not valid." };
  }
  // Fills the hidden "user_id" field described in docs/n8n-changes.md.
  url.searchParams.set("user_id", userId);

  const body = new FormData();
  for (const key of Object.keys(fields) as (keyof ProductFields)[]) {
    body.set(FIELD_NAME[key], fields[key]);
  }
  body.set(FIELD_NAME.photo, photo, photo.name || "photo");
  body.set("user_id", userId);

  try {
    const res = await fetch(url, { method: "POST", body, signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
    if (!res.ok) return { ok: false, error: "The analysis service refused the request. Please try again later." };
    return { ok: true };
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === "TimeoutError";
    return {
      ok: false,
      error: timedOut
        ? "The analysis service did not answer in time. The product may or may not have been received."
        : "Could not reach the analysis service. Please try again later.",
    };
  }
}
