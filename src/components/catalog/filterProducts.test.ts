import { expect, it } from "vitest";
import {
  filterProducts,
  getFacets,
  parseProductQuery,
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

it("галочки фильтра сужают выдачу", () => {
  const withDiscount = filterProducts({ flags: ["discount"] });
  expect(withDiscount.every((product) => product.oldPrice)).toBe(true);

  const newAndInStock = filterProducts({ flags: ["new", "stock"] });
  expect(
    newAndInStock.every((product) => product.isNew && product.stock > 0),
  ).toBe(true);
});

it("цена от и до включительно", () => {
  const result = filterProducts({ minPrice: 9490, maxPrice: 12490 });
  expect(result.map((product) => product.price).sort((a, b) => a - b)).toEqual([
    9490, 9990, 11990, 12490,
  ]);
});

it("фильтр по бренду и подразделу", () => {
  expect(filterProducts({ brands: ["SoundPeak", "Lumio"] })).toHaveLength(3);
  expect(
    filterProducts({ category: "clothes", subcategory: "Джинсы" }),
  ).toHaveLength(1);
});

it("счётчики считаются по разделу целиком", () => {
  const facets = getFacets({ category: "kids", flags: ["discount"] });
  expect(facets.total).toBe(5);
  expect(facets.flags.stock).toBe(4);
  expect(facets.flags.new).toBe(1);
  expect(facets.brands).toEqual([{ name: "LEGO", count: 5 }]);
  expect(facets.price).toEqual({ min: 24990, max: 89990 });
});

it("пустой раздел — пустые счётчики и нет цены", () => {
  const facets = getFacets({ category: "books" });
  expect(facets.total).toBe(0);
  expect(facets.price).toBeNull();
});

it("разбор адреса пропускает мусор", () => {
  const query = parseProductQuery(
    new URLSearchParams(
      "category=nope&sort=cheap&min=abc&max=5000&discount=1&new=0&brand=LEGO",
    ),
  );
  expect(query).toEqual({
    search: undefined,
    category: undefined,
    subcategory: undefined,
    flags: ["discount"],
    minPrice: undefined,
    maxPrice: 5000,
    brands: ["LEGO"],
    sort: undefined,
  });
});
