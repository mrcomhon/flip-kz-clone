"use client";

import CartIcon from "@/assets/icons/cart.svg?react";
import Link from "next/link";
import styles from "./Cart.module.scss";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/store/hooks";

export function Cart() {
  const { t } = useTranslation();
  const count = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  const label =
    count > 0
      ? t("header.cart.withCount", { count })
      : t("header.cart.cartName");

  return (
    <Link className={styles.cart} href="/cart" aria-label={label}>
      <span className={styles.iconWrapper}>
        <CartIcon className={styles.icon} aria-hidden="true" />
        {count > 0 && (
          <span className={styles.count} aria-hidden="true">
            {count}
          </span>
        )}
      </span>
      <div className={styles.cartExtra} aria-hidden="true">
        <div className="p500">{t("header.cart.cartName")}</div>
        <div className="p300">
          {count > 0
            ? t("header.cart.items", { count })
            : t("header.cart.cartEmpty")}
        </div>
      </div>
    </Link>
  );
}
