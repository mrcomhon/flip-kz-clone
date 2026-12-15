"use client";

import clsx from "clsx";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import type { Product } from "@/data/productData";
import { ProductCard } from "./ProductCard";
import styles from "./ProductList.module.scss";

type Edges = {
  atStart: boolean;
  atEnd: boolean;
};

function readEdges(track: HTMLElement): Edges {
  return {
    atStart: track.scrollLeft <= 1,
    atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
  };
}

type ProductCarouselProps = {
  products: Product[];
  title: string;
};

// Лента подборки: карточки той же ширины, что в сетке, листаются
// колесом, свайпом или стрелками. Стрелки видны при наведении и
// скрываются у краёв ленты.
export function ProductCarousel({ products, title }: ProductCarouselProps) {
  const { t } = useTranslation();
  const titleId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState<Edges>({ atStart: true, atEnd: false });

  // Если все карточки влезли, стрелка «вперёд» не нужна. Ширина ленты
  // меняется вместе с окном, поэтому края пересчитываются при ресайзе.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(() => setEdges(readEdges(track)));
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({ left: direction * track.clientWidth });
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <div className={styles.carousel}>
        {!edges.atStart && (
          <button
            type="button"
            className={clsx(styles.arrow, styles.arrowBack)}
            aria-label={t("product.scrollBack")}
            onClick={() => scrollByPage(-1)}
          >
            <TbChevronLeft aria-hidden="true" />
          </button>
        )}
        <ul
          ref={trackRef}
          role="list"
          className={clsx(styles.list, styles.track)}
          onScroll={(event) => setEdges(readEdges(event.currentTarget))}
        >
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        {!edges.atEnd && (
          <button
            type="button"
            className={clsx(styles.arrow, styles.arrowForward)}
            aria-label={t("product.scrollForward")}
            onClick={() => scrollByPage(1)}
          >
            <TbChevronRight aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
