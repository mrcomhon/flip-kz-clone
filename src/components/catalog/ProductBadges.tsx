import clsx from "clsx";
import { useTranslation } from "react-i18next";
import type { Product } from "@/data/productData";
import { getDiscountPercent } from "@/lib/price";
import styles from "./ProductBadges.module.scss";

type ProductBadgesProps = {
  product: Product;
  className?: string;
};

type Badge = {
  key: string;
  tone: string;
  text: string;
  hint?: string;
};

export function ProductBadges({ product, className }: ProductBadgesProps) {
  const { t } = useTranslation();
  const discount = getDiscountPercent(product.price, product.oldPrice);

  // Порядок как на flip.kz: реклама, скидка, рассрочка, новинка.
  const badges: Badge[] = [];

  if (product.isAd) {
    badges.push({ key: "ad", tone: styles.ad, text: t("product.badges.ad") });
  }

  if (discount) {
    badges.push({
      key: "discount",
      tone: styles.discount,
      text: `-${discount}%`,
    });
  }

  if (product.hasInstallment) {
    badges.push({
      key: "installment",
      tone: styles.installment,
      text: "0-0-4",
      hint: t("product.badges.installment"),
    });
  }

  if (product.isNew) {
    badges.push({
      key: "new",
      tone: styles.new,
      text: t("product.badges.new"),
    });
  }

  if (badges.length === 0) {
    return null;
  }

  return (
    <ul
      role="list"
      className={clsx(styles.badges, className)}
      aria-label={t("product.badges.label")}
    >
      {badges.map((badge) => (
        <li key={badge.key} className={clsx(styles.badge, badge.tone)}>
          {badge.hint && <span className="visually-hidden">{badge.hint} </span>}
          {badge.text}
        </li>
      ))}
    </ul>
  );
}
