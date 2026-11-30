import { z } from "zod";

/** Limits come from the workflow's "Prepare image" step: under about 3 MB, jpeg/png/webp. */
export const PHOTO_MAX_BYTES = 3_000_000;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const LANGUAGES = [
  { value: "fr", label: "French (fr)" },
  { value: "ar", label: "Arabic (ar)" },
  { value: "derja", label: "Tunisian Arabic (derja)" },
] as const;

const optionalText = (max: number) => z.string().trim().max(max, `Use ${max} characters or fewer.`).optional().default("");

export const productFieldsSchema = z.object({
  productName: z.string().trim().min(1, "Enter the product name.").max(150, "Use 150 characters or fewer."),
  description: optionalText(3000),
  specs: optionalText(2000),
  language: z.enum(["fr", "ar", "derja"], { message: "Choose a language." }),
  productLink: z
    .string()
    .trim()
    .max(500, "Use 500 characters or fewer.")
    .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Enter a full link starting with http:// or https://")
    .optional()
    .default(""),
  targetCountry: optionalText(80),
  salesChannel: optionalText(120),
  sellingPrice: optionalText(40),
  advertisingBudget: optionalText(40),
});

export type ProductFields = z.infer<typeof productFieldsSchema>;

/** Returns an error message, or null when the file is acceptable. */
export function checkPhoto(file: { size: number; type: string } | null | undefined): string | null {
  if (!file || file.size === 0) return "Add a product photo.";
  if (!(PHOTO_TYPES as readonly string[]).includes(file.type)) return "Use a JPG, PNG or WebP photo.";
  if (file.size > PHOTO_MAX_BYTES) return "The photo is too large. Use one under 3 MB.";
  return null;
}
