import { isCategoryKey, type CategoryKey } from "@/data/categories";
import { products, type Product } from "@/data/productData";
import { getDiscountPercent } from "@/lib/price";
import ru from "@/i18n/locales/ru";

export const sortKeys = [
  "popular",
  "priceAsc",
  "priceDesc",
  "discount",
  "rating",
  "new",
] as const;

export type SortKey = (typeof sortKeys)[number];

export function isSortKey(value: string): value is SortKey {
  return (sortKeys as readonly string[]).includes(value);
}

// Галочки блока «Фильтр» слева, как на flip.kz. Ключ — имя параметра
// в адресе: `/catalog/kids?discount=1&stock=1`.
export const flagKeys = [
  "stock",
  "new",
  "leader",
  "discount",
  "reviews",
  "installment",
] as const;

export type FlagKey = (typeof flagKeys)[number];

// «Лидер продаж» — товар, который купили больше тысячи раз.
const LEADER_SOLD = 1000;

const flagTests: Record<FlagKey, (product: Product) => boolean> = {
  stock: (product) => product.stock > 0,
  new: (product) => Boolean(product.isNew),
  leader: (product) => product.sold >= LEADER_SOLD,
  discount: (product) =>
    getDiscountPercent(product.price, product.oldPrice) !== null,
  reviews: (product) => product.reviews > 0,
  installment: (product) => Boolean(product.hasInstallment),
};

export type ProductQuery = {
  search?: string;
  category?: CategoryKey;
  subcategory?: string;
  flags?: FlagKey[];
  minPrice?: number;
  maxPrice?: number;
  brands?: string[];
  sort?: SortKey;
};

function normalize(text: string) {
  return text.toLowerCase().replaceAll("ё", "е").trim();
}

// Каждое слово запроса должно найтись в названии, бренде, подразделе
// или разделе: «lego porsche» найдёт один набор, а не все Lego.
function matchesSearch(product: Product, words: string[]) {
  const text = normalize(
    [
      product.name,
      product.brand,
      product.subcategory,
      ru.categories[product.category],
    ].join(" "),
  );

  return words.every((word) => text.includes(word));
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const sorted = [...list];

  switch (sort) {
    case "priceAsc":
      return sorted.sort((a, b) => a.price - b.price);
    case "priceDesc":
      return sorted.sort((a, b) => b.price - a.price);
    case "discount":
      return sorted.sort(
        (a, b) =>
          (getDiscountPercent(b.price, b.oldPrice) ?? 0) -
          (getDiscountPercent(a.price, a.oldPrice) ?? 0),
      );
    case "rating":
      return sorted.sort(
        (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      );
    case "new":
      return sorted.sort(
        (a, b) =>
          Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.id - a.id,
      );
    case "popular":
      return sorted.sort((a, b) => b.sold - a.sold);
  }
}

// Поиск и раздел задают «круг» товаров. Остальные фильтры сужают его,
// а счётчики рядом с галочками считаются по кругу целиком — так видно,
// сколько товаров даст каждая галочка.
function getScope(query: ProductQuery, source: Product[]) {
  const words = normalize(query.search ?? "")
    .split(/\s+/)
    .filter(Boolean);

  return source.filter(
    (product) =>
      (!query.category || product.category === query.category) &&
      (words.length === 0 || matchesSearch(product, words)),
  );
}

function countBy(list: Product[], key: (product: Product) => string) {
  const counts = new Map<string, number>();

  for (const product of list) {
    counts.set(key(product), (counts.get(key(product)) ?? 0) + 1);
  }

  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ru"));
}

export function filterProducts(
  query: ProductQuery,
  source: Product[] = products,
): Product[] {
  const brands = query.brands ?? [];

  const found = getScope(query, source).filter(
    (product) =>
      (!query.subcategory || product.subcategory === query.subcategory) &&
      (query.flags ?? []).every((flag) => flagTests[flag](product)) &&
      (query.minPrice === undefined || product.price >= query.minPrice) &&
      (query.maxPrice === undefined || product.price <= query.maxPrice) &&
      (brands.length === 0 || brands.includes(product.brand)),
  );

  return sortProducts(found, query.sort ?? "popular");
}

export type CatalogFacets = {
  total: number;
  flags: Record<FlagKey, number>;
  categories: { name: string; count: number }[];
  subcategories: { name: string; count: number }[];
  brands: { name: string; count: number }[];
  price: { min: number; max: number } | null;
};

export function getFacets(
  query: ProductQuery,
  source: Product[] = products,
): CatalogFacets {
  const scope = getScope(query, source);
  const prices = scope.map((product) => product.price);

  return {
    total: scope.length,
    flags: Object.fromEntries(
      flagKeys.map((flag) => [flag, scope.filter(flagTests[flag]).length]),
    ) as Record<FlagKey, number>,
    categories: countBy(scope, (product) => product.category),
    subcategories: countBy(scope, (product) => product.subcategory),
    brands: countBy(scope, (product) => product.brand),
    price: prices.length
      ? { min: Math.min(...prices), max: Math.max(...prices) }
      : null,
  };
}

function toNumber(value: string | null) {
  if (value === null || value.trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : undefined;
}

// Один разбор адреса и для API, и для страницы: параметры страницы
// уходят в запрос к API как есть.
export function parseProductQuery(params: URLSearchParams): ProductQuery {
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "";

  return {
    search: params.get("search") ?? undefined,
    category: isCategoryKey(category) ? category : undefined,
    subcategory: params.get("sub") ?? undefined,
    flags: flagKeys.filter((flag) => params.get(flag) === "1"),
    minPrice: toNumber(params.get("min")),
    maxPrice: toNumber(params.get("max")),
    brands: params.getAll("brand"),
    sort: isSortKey(sort) ? sort : undefined,
  };
}
