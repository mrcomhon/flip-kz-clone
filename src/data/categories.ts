// Разделы каталога в том же порядке, что в меню слева на flip.kz.
// Названия — в локалях, ключ `categories.<key>`.
export const categoryKeys = [
  "books",
  "beauty",
  "food",
  "pets",
  "home",
  "health",
  "garden",
  "kids",
  "clothes",
  "office",
  "electronics",
  "appliances",
  "repair",
  "auto",
  "sport",
] as const;

export type CategoryKey = (typeof categoryKeys)[number];

export function isCategoryKey(value: string): value is CategoryKey {
  return (categoryKeys as readonly string[]).includes(value);
}
