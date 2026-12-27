import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCatalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "Скидки и акции",
};

export default function ActionsPage() {
  return (
    <Suspense fallback={null}>
      <ProductCatalog kind="actions" />
    </Suspense>
  );
}
