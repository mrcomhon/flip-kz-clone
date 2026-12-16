import type { CartItem } from "./cartSlice";

// Корзина из localStorage: пропускаем всё, что не похоже на товар
// с целым количеством от одного, чтобы испорченная запись не ломала страницу.
export function parseCart(text: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(text);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        Number.isInteger(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}
