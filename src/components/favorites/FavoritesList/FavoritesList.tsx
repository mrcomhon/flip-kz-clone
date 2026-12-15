"use client";

import { ProductGrid } from "@/components/catalog";
import { Container } from "@/components/layout/Container";
import { products } from "@/data/productData";
import { useAppSelector } from "@/store/hooks";
import styles from "./FavoritesList.module.scss";
import { useTranslation } from "react-i18next";

export function FavoritesList() {
  const { t } = useTranslation();
  const favoriteIds = useAppSelector((state) => state.favorites.value);
  const hydrate = useAppSelector((state) => state.favorites.isHydrated);

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  );

  if (hydrate === false) {
    return null;
  }

  return (
    <Container>
      {favoriteProducts.length === 0 ? (
        <p className={styles.empty}>{t("favoritesPage.empty")}</p>
      ) : (
        <ProductGrid products={favoriteProducts} />
      )}
    </Container>
  );
}
