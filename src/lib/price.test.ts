import { expect, it } from "vitest";
import { formatPrice, getDiscountPercent } from "./price";

it("разряды через узкий пробел, перед ₸ неразрывный", () => {
  expect(formatPrice(2190)).toBe("2\u202F190\u00A0₸");
  expect(formatPrice(109990)).toBe("109\u202F990\u00A0₸");
  expect(formatPrice(950)).toBe("950\u00A0₸");
});

it("цена округляется до тенге", () => {
  expect(formatPrice(1999.6)).toBe("2\u202F000\u00A0₸");
});

it("скидка в процентах как на flip.kz", () => {
  expect(getDiscountPercent(2190, 2999)).toBe(27);
  expect(getDiscountPercent(1918, 3836)).toBe(50);
});

it("без старой цены или с ценой не ниже старой скидки нет", () => {
  expect(getDiscountPercent(1000)).toBeNull();
  expect(getDiscountPercent(1000, 1000)).toBeNull();
  expect(getDiscountPercent(1200, 1000)).toBeNull();
});
