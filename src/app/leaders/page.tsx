import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCatalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "Лидеры продаж",
};

export default function LeadersPage() {
  return (
    <Suspense fallback={null}>
      <ProductCatalog kind="leaders" />
    </Suspense>
  );
}
