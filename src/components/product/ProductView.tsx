"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductCarousel } from "@/components/catalog";
import { ProductBadges } from "@/components/catalog/ProductBadges";
import { sortProducts } from "@/components/catalog/filterProducts";
import { FavoriteButton } from "@/components/favorites";
import { Container } from "@/components/layout/Container";
import { products, type Product } from "@/data/productData";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import { toggleFavorite } from "@/store/favoritesSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { BuyBox } from "./BuyBox";
import { Stars } from "./Stars";
import styles from "./ProductView.module.scss";

type ProductViewProps = {
  product: Product;
};

const SIMILAR_COUNT = 10;

// Сначала товары того же раздела, потом популярные из остальных,
// чтобы лента не была пустой у раздела с одним товаром.
function getSimilar(product: Product) {
  const others = sortProducts(
    products.filter((item) => item.id !== product.id),
    "popular",
  );
  const sameCategory = others.filter(
    (item) => item.category === product.category,
  );
  const rest = others.filter((item) => item.category !== product.category);

  return [...sameCategory, ...rest].slice(0, SIMILAR_COUNT);
}

export function ProductView({ product }: ProductViewProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) =>
    state.favorites.value.includes(product.id),
  );
  const discount = getDiscountPercent(product.price, product.oldPrice);

  return (
    <main className={styles.page}>
      <Container>
        <nav aria-label={t("productPage.breadcrumbs")}>
          <ol className={styles.breadcrumbs}>
            <li>
              <Link href={`/catalog/${product.category}`}>
                {t(`categories.${product.category}`)}
              </Link>
            </li>
            <li>
              <Link
                href={`/catalog/${product.category}?sub=${encodeURIComponent(product.subcategory)}`}
              >
                {product.subcategory}
              </Link>
            </li>
          </ol>
        </nav>

        <div className={styles.layout}>
          <div className={styles.gallery}>
            <img
              className={styles.image}
              src={product.image}
              alt={product.name}
              width={640}
              height={640}
            />
            <FavoriteButton
              onToggleFavorite={() => dispatch(toggleFavorite(product.id))}
              isFavorite={isFavorite}
              productName={product.name}
            />
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{product.name}</h1>
            <ProductBadges product={product} />
            <p className={styles.rating}>
              <Stars rating={product.rating} />
              <span className={styles.ratingValue}>
                <span className="visually-hidden">
                  {t("product.rating", {
                    rating: product.rating.toFixed(1),
                    count: product.reviews,
                  })}
                </span>
                <span aria-hidden="true">{product.rating.toFixed(1)}</span>
              </span>
              <span className={styles.reviews} aria-hidden="true">
                {t("productPage.reviews", { count: product.reviews })}
              </span>
            </p>

            <dl className={styles.prices}>
              {product.oldPrice ? (
                <>
                  <div>
                    <dt>{t("productPage.price")}</dt>
                    <dd>
                      <s>{formatPrice(product.oldPrice)}</s>
                    </dd>
                  </div>
                  <div>
                    <dt>{t("productPage.discountPrice")}</dt>
                    <dd className={styles.currentPrice}>
                      {formatPrice(product.price)}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("productPage.saving")}</dt>
                    <dd>
                      {formatPrice(product.oldPrice - product.price)} (
                      {discount}%)
                    </dd>
                  </div>
                </>
              ) : (
                <div>
                  <dt>{t("productPage.price")}</dt>
                  <dd className={styles.currentPrice}>
                    {formatPrice(product.price)}
                  </dd>
                </div>
              )}
            </dl>

            <p className={styles.description}>{product.description}</p>
          </div>

          <BuyBox product={product} className={styles.buyBox} />
        </div>

        <section className={styles.details} aria-labelledby="product-details">
          <h2 id="product-details" className={styles.detailsTitle}>
            {t("productPage.details")}
          </h2>
          <dl className={styles.specs}>
            {product.specs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <ProductCarousel
          title={t("productPage.similar")}
          products={getSimilar(product)}
        />
      </Container>
    </main>
  );
}
