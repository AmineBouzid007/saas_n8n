import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { EmptyState } from "@/components/app/empty-state";

export const metadata: Metadata = { title: "New analysis" };

export default function NewAnalysisPage() {
  return (
    <div>
      <p className="text-sm font-medium text-muted-foreground">New analysis</p>
      <h1 className="mt-1 text-4xl sm:text-5xl">Submit a product</h1>
      <EmptyState icon={<Clock className="size-5" />} title="Product submission is not available yet" className="mt-10">
        This is the next part of Startilo to be built. You will be able to add a product name, a photo and your notes here.
      </EmptyState>
      <div className="mt-6 flex justify-center">
        <LinkButton href="/dashboard" variant="secondary">Back to dashboard</LinkButton>
      </div>
    </div>
  );
}
