"use client";

import Link from "next/link";
import clsx from "clsx";
import { TbMapPin, TbPackage, TbShoppingCart } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import { DeliveryLine } from "@/components/catalog/DeliveryLine";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import type { Product } from "@/data/productData";
import { formatPrice, getDiscountPercent } from "@/lib/price";
import { formatSold } from "@/lib/sold";
import { addToCart } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "./BuyBox.module.scss";

type BuyBoxProps = {
  product: Product;
  className?: string;
};

const LOW_STOCK = 10;
const INSTALLMENT_MONTHS = 4;

// Правая колонка страницы товара: цена, рассрочка, наличие, доставка
// и кнопка корзины. Пока корзина не прочитана из localStorage, кнопка
// выключена: иначе чтение затёрло бы только что добавленный товар.
export function BuyBox({ product, className }: BuyBoxProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isHydrated = useAppSelector((state) => state.cart.isHydrated);
  const cartItem = useAppSelector((state) =>
    state.cart.items.find((item) => item.id === product.id),
  );
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const isAvailable = product.stock > 0;
  const isLowStock = isAvailable && product.stock <= LOW_STOCK;

  return (
    <aside
      className={clsx(styles.box, className)}
      aria-label={t("productPage.buyBox")}
    >
      {product.oldPrice && (
        <p className={styles.oldRow}>
          <span className="visually-hidden">{t("product.oldPrice")} </span>
          <s>{formatPrice(product.oldPrice)}</s>
          <span className={styles.discount}>-{discount}%</span>
        </p>
      )}
      <p className={styles.price}>
        <span className="visually-hidden">{t("product.price")} </span>
        {formatPrice(product.price)}
      </p>

      {product.hasInstallment && (
        <div className={styles.installment}>
          <b>
            {t("productPage.installment", {
              amount: formatPrice(
                Math.ceil(product.price / INSTALLMENT_MONTHS),
              ),
            })}
          </b>
          <span>{t("productPage.installmentHint")}</span>
        </div>
      )}

      {isLowStock && (
        <p className={styles.lowStock}>
          {t(
            product.oldPrice
              ? "productPage.onlyLeftDiscount"
              : "productPage.onlyLeft",
            { count: product.stock },
          )}
        </p>
      )}
      <p className={isAvailable ? styles.inStock : styles.outOfStock}>
        {t(isAvailable ? "productPage.inStock" : "productPage.outOfStock")}
      </p>

      <p className={styles.seller}>
        {t("productPage.seller")} <span>FlipClone</span>
      </p>

      {isAvailable && (
        <div className={styles.delivery}>
          <DeliveryLine
            className={styles.deliveryLine}
            days={product.deliveryDays}
            isAvailable
          />
          <p className={styles.city}>
            <TbMapPin aria-hidden="true" />
            {t("productPage.city")}
          </p>
        </div>
      )}

      {cartItem ? (
        <div className={styles.inCart}>
          <QuantityStepper
            id={product.id}
            name={product.name}
            quantity={cartItem.quantity}
            max={product.stock}
          />
          <Link href="/cart" className={styles.cartLink}>
            {t("productPage.goToCart")}
          </Link>
        </div>
      ) : (
        <button
          type="button"
          className={styles.addButton}
          disabled={!isAvailable || !isHydrated}
          onClick={() => dispatch(addToCart(product.id))}
        >
          <TbShoppingCart aria-hidden="true" />
          {t("productPage.addToCart")}
        </button>
      )}

      <p className={styles.sold}>
        <TbPackage aria-hidden="true" />
        <span>
          {t("productPage.sold", { count: formatSold(product.sold) })}
        </span>
      </p>

      <nav className={styles.help} aria-labelledby="buy-box-help">
        <h2 id="buy-box-help" className={styles.helpTitle}>
          {t("productPage.help")}
        </h2>
        <ul role="list" className={styles.helpList}>
          <li>
            <Link href="/info/delivery">
              {t("header.menu.deliveryMethods")}
            </Link>
          </li>
          <li>
            <Link href="/info/payment">{t("header.menu.paymentMethods")}</Link>
          </li>
          <li>
            <Link href="/info/contacts">{t("header.auth.contacts")}</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
