"use client";

import Link from "next/link";
import { useState } from "react";
import { TbMoodSad, TbTrash } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/layout/Container";
import { getProduct } from "@/data/productData";
import { formatPrice } from "@/lib/price";
import { clearCart, removeFromCart } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { getCartTotals, type CartLine } from "./getCartTotals";
import { QuantityStepper } from "./QuantityStepper";
import styles from "./CartView.module.scss";

export function CartView() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const isHydrated = useAppSelector((state) => state.cart.isHydrated);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  // Товар, которого больше нет в каталоге, просто не показываем.
  const lines: CartLine[] = items.flatMap((item) => {
    const product = getProduct(item.id);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const totals = getCartTotals(lines);

  // Учебный проект: заказ не отправляется, номер — хвост текущего времени.
  const checkout = () => {
    setOrderNumber(String(Date.now()).slice(-6));
    dispatch(clearCart());
  };

  if (!isHydrated) {
    return null;
  }

  return (
    <main className={styles.page}>
      <Container>
        <h1 className={styles.title}>{t("cartPage.title")}</h1>

        {orderNumber ? (
          <section className={styles.notice} aria-live="polite">
            <h2 className={styles.noticeTitle}>{t("cartPage.orderedTitle")}</h2>
            <p>{t("cartPage.orderedText", { number: orderNumber })}</p>
            <Link href="/" className={styles.noticeLink}>
              {t("cartPage.continue")}
            </Link>
          </section>
        ) : lines.length === 0 ? (
          <section className={styles.notice}>
            <h2 className={styles.noticeTitle}>
              {t("cartPage.emptyTitle")}{" "}
              <TbMoodSad className={styles.sad} aria-hidden="true" />
            </h2>
            <p>{t("cartPage.emptyText")}</p>
            <p>{t("cartPage.emptyHint")}</p>
            <Link href="/" className={styles.noticeLink}>
              {t("cartPage.emptyLink")}
            </Link>
          </section>
        ) : (
          <div className={styles.layout}>
            <ul role="list" className={styles.list}>
              {lines.map(({ product, quantity }) => (
                <li key={product.id} className={styles.row}>
                  <img
                    className={styles.image}
                    src={product.image}
                    alt=""
                    width={96}
                    height={96}
                  />
                  <div className={styles.about}>
                    <Link
                      href={`/product/${product.id}`}
                      className={styles.name}
                    >
                      {product.name}
                    </Link>
                    <p className={styles.subtitle}>{product.subtitle}</p>
                    <button
                      type="button"
                      className={styles.remove}
                      aria-label={t("cartPage.removeLabel", {
                        name: product.name,
                      })}
                      onClick={() => dispatch(removeFromCart(product.id))}
                    >
                      <TbTrash aria-hidden="true" />
                      {t("cartPage.remove")}
                    </button>
                  </div>
                  <QuantityStepper
                    className={styles.stepper}
                    id={product.id}
                    name={product.name}
                    quantity={quantity}
                    max={Math.max(product.stock, quantity)}
                  />
                  <p className={styles.prices}>
                    <span className={styles.price}>
                      {formatPrice(product.price * quantity)}
                    </span>
                    {product.oldPrice && (
                      <s className={styles.oldPrice}>
                        {formatPrice(product.oldPrice * quantity)}
                      </s>
                    )}
                  </p>
                </li>
              ))}
            </ul>

            <aside className={styles.summary} aria-labelledby="cart-summary">
              <h2 id="cart-summary" className={styles.summaryTitle}>
                {t("cartPage.summary")}
              </h2>
              <dl className={styles.totals}>
                <div>
                  <dt>{t("cartPage.goods", { count: totals.count })}</dt>
                  <dd>{formatPrice(totals.full)}</dd>
                </div>
                {totals.full > totals.total && (
                  <div className={styles.saving}>
                    <dt>{t("cartPage.discount")}</dt>
                    <dd>−{formatPrice(totals.full - totals.total)}</dd>
                  </div>
                )}
                <div>
                  <dt>{t("cartPage.delivery")}</dt>
                  <dd>{t("cartPage.free")}</dd>
                </div>
                <div className={styles.total}>
                  <dt>{t("cartPage.total")}</dt>
                  <dd>{formatPrice(totals.total)}</dd>
                </div>
              </dl>
              <button
                type="button"
                className={styles.checkout}
                onClick={checkout}
              >
                {t("cartPage.checkout")}
              </button>
              <p className={styles.note}>{t("cartPage.demoNote")}</p>
            </aside>
          </div>
        )}
      </Container>
    </main>
  );
}
