"use client";

import { TbMinus, TbPlus } from "react-icons/tb";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { setQuantity } from "@/store/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import styles from "./QuantityStepper.module.scss";

type QuantityStepperProps = {
  id: number;
  name: string;
  quantity: number;
  max: number;
  className?: string;
};

export function QuantityStepper({
  id,
  name,
  quantity,
  max,
  className,
}: QuantityStepperProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const change = (next: number) =>
    dispatch(setQuantity({ id, quantity: Math.min(next, max) }));

  return (
    <div
      role="group"
      aria-label={t("quantity.label", { name })}
      className={clsx(styles.stepper, className)}
    >
      <button
        type="button"
        className={styles.button}
        aria-label={t("quantity.decrease")}
        disabled={quantity <= 1}
        onClick={() => change(quantity - 1)}
      >
        <TbMinus aria-hidden="true" />
      </button>
      <output className={styles.value} aria-live="polite">
        {quantity}
      </output>
      <button
        type="button"
        className={styles.button}
        aria-label={t("quantity.increase")}
        disabled={quantity >= max}
        onClick={() => change(quantity + 1)}
      >
        <TbPlus aria-hidden="true" />
      </button>
    </div>
  );
}
