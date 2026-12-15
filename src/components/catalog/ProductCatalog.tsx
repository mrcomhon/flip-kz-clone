"use client";

import { Container } from "@/components/layout/Container";
import styles from "./ProductCatalog.module.scss";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import type { Product } from "@/data/productData";
import { ProductGrid } from "./ProductGrid";

type ProductCatalogProps = {
  searchQuery: string;
};

export function ProductCatalog({ searchQuery }: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        setIsError(false);
        const params = new URLSearchParams();
        params.set("search", searchQuery);
        const response = await fetch(`/api/products?${params}`);
        if (!response.ok) throw new Error("error");
        const data: Product[] = await response.json();
        setProducts(data);
      } catch {
        setIsError(true);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [searchQuery]);

  let message = t("product.notFound");
  if (isLoading) {
    message = t("product.loading");
  }
  if (isError) {
    message = t("product.error");
  }

  return (
    <Container>
      {products.length === 0 ? (
        <p className={styles.notFound}>{message}</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </Container>
  );
}
