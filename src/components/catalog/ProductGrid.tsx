"use client";

import clsx from "clsx";
import { useId } from "react";
import type { Product } from "@/data/productData";
import { ProductCard } from "./ProductCard";
import styles from "./ProductList.module.scss";

type ProductGridProps = {
  products: Product[];
  title?: string;
  isTitleMuted?: boolean;
};

export function ProductGrid({
  products,
  title,
  isTitleMuted,
}: ProductGridProps) {
  const titleId = useId();

  return (
    <section
      className={styles.section}
      aria-labelledby={title ? titleId : undefined}
    >
      {title && (
        <h2
          id={titleId}
          className={clsx(styles.title, isTitleMuted && styles.titleMuted)}
        >
          {title}
        </h2>
      )}
      <ul role="list" className={clsx(styles.list, styles.grid)}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
