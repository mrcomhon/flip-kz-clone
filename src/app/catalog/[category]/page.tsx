import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCatalog } from "@/components/catalog";
import { categoryKeys, isCategoryKey } from "@/data/categories";
import ru from "@/i18n/locales/ru";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryKeys.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/catalog/[category]">): Promise<Metadata> {
  const { category } = await params;

  return {
    title: isCategoryKey(category) ? ru.categories[category] : undefined,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/catalog/[category]">) {
  const { category } = await params;

  if (!isCategoryKey(category)) {
    notFound();
  }

  return (
    <Suspense fallback={null}>
      <ProductCatalog kind="category" category={category} />
    </Suspense>
  );
}
