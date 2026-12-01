import "server-only";
import { getN8nFormUrl } from "@/lib/env";
import type { ProductFields } from "@/lib/validation/product";

/**
 * Adapter for the existing n8n "Product launch pack" form trigger.
 *
 * n8n form triggers are not a documented API. A browser loads the form page, then posts
 * multipart data using each input's `name`. So that we do not guess those names, each submission
 * first loads the form page and matches inputs to the labels defined in the workflow. If a
 * label cannot be found, we fall back to "field-0", "field-1", ... (the order in the node).
 * The fallback is an unverified assumption about n8n. This is the only file that talks to n8n.
 */
const LABEL = {
  productName: "Product name",
  description: "Description",
  specs: "Specs",
  language: "Language",
  productLink: "Product link",
  targetCountry: "Target country",
  salesChannel: "Sales channel",
  sellingPrice: "Selling price",
  advertisingBudget: "Advertising budget",
  photo: "Photo",
} as const;

const FALLBACK_NAME = {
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

type Key = keyof typeof LABEL;

const clean = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").replace(/\*$/, "").trim().toLowerCase();

/** Reads the form page and returns the input name for each label we know. Missing labels are omitted. */
async function discoverNames(formUrl: URL): Promise<Partial<Record<Key, string>>> {
  try {
    const res = await fetch(formUrl, { signal: AbortSignal.timeout(15_000), cache: "no-store" });
    if (!res.ok) return {};
    const html = await res.text();
    const nameById = new Map<string, string>();
    for (const m of html.matchAll(/<(?:input|textarea|select)\b[^>]*>/gi)) {
      const id = /\bid="([^"]*)"/.exec(m[0])?.[1];
      const name = /\bname="([^"]*)"/.exec(m[0])?.[1];
      if (name) nameById.set(id ?? name, name);
    }
    const found: Partial<Record<Key, string>> = {};
    for (const m of html.matchAll(/<label\b[^>]*\bfor="([^"]*)"[^>]*>([\s\S]*?)<\/label>/gi)) {
      const text = clean(m[2]);
      const name = nameById.get(m[1]);
      if (!name) continue;
      for (const key of Object.keys(LABEL) as Key[]) if (LABEL[key].toLowerCase() === text) found[key] = name;
    }
    return found;
  } catch {
    return {};
  }
}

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

  const names = await discoverNames(url);
  const nameOf = (key: Key) => names[key] ?? FALLBACK_NAME[key];

  const body = new FormData();
  for (const key of Object.keys(fields) as (keyof ProductFields)[]) {
    body.set(nameOf(key), fields[key]);
  }
  body.set(nameOf("photo"), photo, photo.name || "photo");
  body.set("user_id", userId);

  try {
    const res = await fetch(url, { method: "POST", body, signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
    if (!res.ok) {
      console.error("n8n form submit failed", { status: res.status });
      return { ok: false, error: `The analysis service refused the request (status ${res.status}). Please try again later.` };
    }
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
