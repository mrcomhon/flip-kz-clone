"use client";

import type { Product } from "@/data/productData";
import { FavoriteButton } from "@/components/favorites";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavorite } from "@/store/favoritesSlice";
import { formatPrice } from "@/lib/price";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { DeliveryLine } from "./DeliveryLine";
import { ProductBadges } from "./ProductBadges";
import { Rating } from "./Rating";
import styles from "./ProductCard.module.scss";

type ProductCardProps = {
  product: Product;
};

// Карточка по замерам flip.kz: картинка, цена со старой ценой и рейтингом,
// плашки, название в две строки, серая строка с деталями и дата доставки.
// Название стоит в разметке первым, чтобы скринридер начинал с него,
// а на экране порядок задаёт CSS `order`. Ссылка в названии растянута
// на всю карточку, сердечко лежит поверх неё.
export function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation();
  const favoriteIds = useAppSelector((state) => state.favorites.value);
  const dispatch = useAppDispatch();
  const isFavorite = favoriteIds.includes(product.id);

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          className={styles.image}
          src={product.image}
          alt=""
          width={640}
          height={640}
          loading="lazy"
        />
        <FavoriteButton
          onToggleFavorite={() => dispatch(toggleFavorite(product.id))}
          isFavorite={isFavorite}
          productName={product.name}
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>
          <Link href={`/product/${product.id}`} className={styles.link}>
            {product.name}
          </Link>
        </h3>
        <div className={styles.priceRow}>
          <p className={styles.prices}>
            <span className="visually-hidden">{t("product.price")} </span>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="visually-hidden">
                  {" "}
                  {t("product.oldPrice")}{" "}
                </span>
                <s className={styles.oldPrice}>
                  {formatPrice(product.oldPrice)}
                </s>
              </>
            )}
          </p>
          <Rating rating={product.rating} reviews={product.reviews} />
        </div>
        <ProductBadges product={product} className={styles.badges} />
        <p className={styles.subtitle}>{product.subtitle}</p>
        <DeliveryLine
          className={styles.delivery}
          days={product.deliveryDays}
          isAvailable={product.stock > 0}
        />
      </div>
    </article>
  );
}
