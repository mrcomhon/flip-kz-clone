import type { CategoryKey } from "@/data/categories";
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

export type ProductQuery = {
  search?: string;
  category?: CategoryKey;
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

export function filterProducts(
  query: ProductQuery,
  source: Product[] = products,
): Product[] {
  const words = normalize(query.search ?? "")
    .split(/\s+/)
    .filter(Boolean);

  const found = source.filter((product) => {
    if (query.category && product.category !== query.category) {
      return false;
    }

    return words.length === 0 || matchesSearch(product, words);
  });

  return sortProducts(found, query.sort ?? "popular");
}
