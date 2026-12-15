import { TbStarFilled } from "react-icons/tb";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import styles from "./Rating.module.scss";

type RatingProps = {
  rating: number;
  reviews: number;
  className?: string;
};

export function Rating({ rating, reviews, className }: RatingProps) {
  const { t } = useTranslation();
  const value = rating.toFixed(1);

  return (
    <p className={clsx(styles.rating, className)}>
      <span className={styles.visual} aria-hidden="true">
        <span className={styles.value}>{value}</span>
        <TbStarFilled className={styles.star} />
        <span className={styles.count}>{reviews}</span>
      </span>
      <span className="visually-hidden">
        {t("product.rating", { rating: value, count: reviews })}
      </span>
    </p>
  );
}
