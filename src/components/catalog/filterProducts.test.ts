import { expect, it } from "vitest";
import {
  filterProducts,
  sortProducts,
} from "@/components/catalog/filterProducts";
import { products } from "@/data/productData";

it("ничего не нашлось", () => {
  expect(filterProducts({ search: "zzqx" })).toEqual([]);
});

it("поиск по названию без учёта регистра", () => {
  const result = filterProducts({ search: "PORSCHE" });
  expect(result.map((product) => product.id)).toEqual([5]);
});

it("все слова запроса должны найтись", () => {
  expect(filterProducts({ search: "lego porsche" })).toHaveLength(1);
  expect(filterProducts({ search: "lego" })).toHaveLength(5);
});

it("поиск по бренду и по разделу", () => {
  expect(filterProducts({ search: "soundpeak" })).toHaveLength(2);
  expect(filterProducts({ search: "электроника" })).toHaveLength(4);
});

it("ё и е считаются одной буквой", () => {
  expect(filterProducts({ search: "чемодан на колесах" })).toHaveLength(1);
});

it("фильтр по разделу", () => {
  const result = filterProducts({ category: "clothes" });
  expect(result).toHaveLength(5);
  expect(result.every((product) => product.category === "clothes")).toBe(true);
});

it("по умолчанию сначала самые продаваемые", () => {
  const sold = filterProducts({}).map((product) => product.sold);
  expect(sold).toEqual([...sold].sort((a, b) => b - a));
});

it("сортировка по цене в обе стороны", () => {
  const asc = sortProducts(products, "priceAsc").map(
    (product) => product.price,
  );
  const desc = sortProducts(products, "priceDesc").map(
    (product) => product.price,
  );
  expect(asc).toEqual([...asc].sort((a, b) => a - b));
  expect(desc).toEqual([...asc].reverse());
});

it("сортировка по скидке ставит товары без скидки в конец", () => {
  const sorted = sortProducts(products, "discount");
  expect(sorted.at(-1)?.oldPrice).toBeUndefined();
  expect(sorted[0].oldPrice).toBeDefined();
});

it("сортировка не меняет исходный массив", () => {
  const before = products.map((product) => product.id);
  sortProducts(products, "priceAsc");
  expect(products.map((product) => product.id)).toEqual(before);
});
