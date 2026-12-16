import { expect, it } from "vitest";
import { getProduct } from "@/data/productData";
import { getCartTotals } from "./getCartTotals";

it("пустая корзина — нули", () => {
  expect(getCartTotals([])).toEqual({ count: 0, full: 0, total: 0 });
});

it("считает количество, сумму без скидки и к оплате", () => {
  const tshirt = getProduct(10)!; // 4 490 вместо 5 990
  const jeans = getProduct(9)!; // 14 990 без скидки
  const totals = getCartTotals([
    { product: tshirt, quantity: 2 },
    { product: jeans, quantity: 1 },
  ]);
  expect(totals).toEqual({
    count: 3,
    full: 5990 * 2 + 14990,
    total: 4490 * 2 + 14990,
  });
});
