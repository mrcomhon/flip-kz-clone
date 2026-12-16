import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/ProductView";
import { getProduct, products } from "@/data/productData";

// Все страницы товаров собираются заранее; неизвестный id — 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[id]">): Promise<Metadata> {
  const product = getProduct(Number((await params).id));

  return {
    title: product?.name,
    description: product?.description,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[id]">) {
  const product = getProduct(Number((await params).id));

  if (!product) {
    notFound();
  }

  return <ProductView product={product} />;
}
