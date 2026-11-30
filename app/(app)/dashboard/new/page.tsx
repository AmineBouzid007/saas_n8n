import type { Metadata } from "next";
import { ProductForm } from "@/components/app/product-form";

export const metadata: Metadata = { title: "New analysis" };

export default function NewAnalysisPage() {
  return (
    <div>
      <p className="text-sm font-medium text-muted-foreground">New analysis</p>
      <h1 className="mt-1 text-4xl sm:text-5xl">Submit a product</h1>
      <p className="mt-3 max-w-prose text-muted-foreground">Add your product and business details. Startilo passes them to your analysis workflow.</p>
      <ProductForm />
    </div>
  );
}
