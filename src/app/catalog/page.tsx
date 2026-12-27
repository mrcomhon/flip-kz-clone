import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCatalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "Каталог",
};

export default function CatalogPage() {
  return (
    <Suspense fallback={null}>
      <ProductCatalog kind="all" />
    </Suspense>
  );
}
