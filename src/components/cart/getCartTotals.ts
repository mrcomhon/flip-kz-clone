import type { Product } from "@/data/productData";

export type CartLine = {
  product: Product;
  quantity: number;
};

// full — по ценам без скидки, total — к оплате; разница — скидка.
export function getCartTotals(lines: CartLine[]) {
  return lines.reduce(
    (totals, { product, quantity }) => ({
      count: totals.count + quantity,
      full: totals.full + (product.oldPrice ?? product.price) * quantity,
      total: totals.total + product.price * quantity,
    }),
    { count: 0, full: 0, total: 0 },
  );
}
