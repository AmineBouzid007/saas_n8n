"use client";

import { useId, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ImageUp } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormMessage, type Feedback } from "@/components/auth/form-message";
import { cn } from "@/lib/utils";
import { LANGUAGES, PHOTO_MAX_BYTES, checkPhoto, productFieldsSchema } from "@/lib/validation/product";
import { submitProductAction } from "@/app/(app)/dashboard/new/actions";

const controlClass = cn(
  "w-full rounded-md border border-border-strong bg-surface px-3.5 text-base text-foreground placeholder:text-muted-foreground/70",
  "transition-[border-color,box-shadow] duration-200 hover:border-foreground/40",
  "focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_rgb(255_83_34/0.18)] focus-visible:outline-none",
  "aria-[invalid=true]:border-red-600 aria-[invalid=true]:shadow-none",
);

function Row({
  label, required, hint, error, children,
}: { label: string; required?: boolean; hint?: string; error?: string; children: (p: { id: string; describedBy?: string; invalid?: boolean }) => React.ReactNode }) {
  const id = useId();
  const describedBy = error ? `${id}-e` : hint ? `${id}-h` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required ? <span className="text-accent" aria-hidden> *</span> : <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children({ id, describedBy, invalid: error ? true : undefined })}
      {error ? (
        <p id={`${id}-e`} role="alert" className="mt-1.5 text-sm text-red-700 dark:text-red-400">{error}</p>
      ) : hint ? (
        <p id={`${id}-h`} className="mt-1.5 text-sm text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

export function ProductForm() {
  const [pending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  if (sent) {
    return (
      <div className="mt-10 rounded-lg border border-border bg-surface p-6 sm:p-8" role="status">
        <h2 className="text-2xl">Your product was sent</h2>
        <p className="mt-3 max-w-prose text-muted-foreground">
          It has been passed to the analysis workflow. Results are not shown in Startilo yet, because that screen has not been built.
          Nothing is published anywhere.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => { setSent(false); setFileName(""); setFeedback(null); }}>Submit another product</Button>
          <LinkButton href="/dashboard" variant="ghost">Back to dashboard</LinkButton>
        </div>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);
    const data = new FormData(e.currentTarget);

    // Same rules as the server. The server checks again, so this only saves a round trip.
    const next: Record<string, string> = {};
    const parsed = productFieldsSchema.safeParse(Object.fromEntries([...data.entries()].filter(([, v]) => typeof v === "string")));
    if (!parsed.success) for (const i of parsed.error.issues) next[String(i.path[0])] ??= i.message;
    const photo = data.get("photo");
    const photoError = checkPhoto(photo instanceof File ? photo : null);
    if (photoError) next.photo = photoError;
    setErrors(next);
    if (Object.keys(next).length) return setFeedback({ type: "error", text: "Please check the highlighted fields." });

    start(async () => {
      const res = await submitProductAction(data);
      if (res.ok) return setSent(true);
      setErrors(res.fieldErrors ?? {});
      setFeedback({ type: "error", text: res.error });
    });
  };

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-10 max-w-2xl space-y-6">
      <Row label="Product name" required error={errors.productName}>
        {(p) => <Input id={p.id} name="productName" maxLength={150} aria-invalid={p.invalid} aria-describedby={p.describedBy} />}
      </Row>
      <Row label="Description" error={errors.description} hint="What it is, who it is for, what makes it different.">
        {(p) => <textarea id={p.id} name="description" rows={4} maxLength={3000} aria-invalid={p.invalid} aria-describedby={p.describedBy} className={cn(controlClass, "py-2.5")} />}
      </Row>
      <Row label="Specs" error={errors.specs} hint="Sizes, materials, numbers.">
        {(p) => <textarea id={p.id} name="specs" rows={3} maxLength={2000} aria-invalid={p.invalid} aria-describedby={p.describedBy} className={cn(controlClass, "py-2.5")} />}
      </Row>
      <Row label="Language of the strategy" required error={errors.language}>
        {(p) => (
          <select id={p.id} name="language" defaultValue="" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={cn(controlClass, "h-11")}>
            <option value="" disabled>Choose a language</option>
            {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        )}
      </Row>
      <Row label="Product link" error={errors.productLink}>
        {(p) => <Input id={p.id} name="productLink" type="url" inputMode="url" placeholder="https://" aria-invalid={p.invalid} aria-describedby={p.describedBy} />}
      </Row>
      <div className="grid gap-6 sm:grid-cols-2">
        <Row label="Target country" error={errors.targetCountry}>
          {(p) => <Input id={p.id} name="targetCountry" placeholder="e.g. Tunisia" aria-invalid={p.invalid} aria-describedby={p.describedBy} />}
        </Row>
        <Row label="Sales channel" error={errors.salesChannel}>
          {(p) => <Input id={p.id} name="salesChannel" placeholder="e.g. WhatsApp, Instagram" aria-invalid={p.invalid} aria-describedby={p.describedBy} />}
        </Row>
        <Row label="Selling price" error={errors.sellingPrice}>
          {(p) => <Input id={p.id} name="sellingPrice" placeholder="e.g. 120 TND" aria-invalid={p.invalid} aria-describedby={p.describedBy} />}
        </Row>
        <Row label="Advertising budget" error={errors.advertisingBudget}>
          {(p) => <Input id={p.id} name="advertisingBudget" placeholder="e.g. 300 TND" aria-invalid={p.invalid} aria-describedby={p.describedBy} />}
        </Row>
      </div>
      <Row label="Product photo" required error={errors.photo} hint={`JPG, PNG or WebP, under ${PHOTO_MAX_BYTES / 1_000_000} MB.`}>
        {(p) => (
          <label className={cn("flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-border-strong bg-surface px-4 py-4 transition-colors hover:border-foreground/40 focus-within:border-accent", p.invalid && "border-red-600")}>
            <ImageUp className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            <span className="min-w-0 truncate text-sm">{fileName || "Choose a photo"}</span>
            <input
              id={p.id}
              name="photo"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              className="sr-only"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
            />
          </label>
        )}
      </Row>
      <FormMessage feedback={feedback} />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="glass" size="lg" loading={pending}>Send to analysis</Button>
        <Link href="/dashboard" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Cancel</Link>
      </div>
      <p className="text-sm text-muted-foreground">Analysis can take a minute or more once it starts. Nothing is published or sent to any ad platform.</p>
    </form>
  );
}
