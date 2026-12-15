// Узкий неразрывный пробел между разрядами и обычный неразрывный перед ₸,
// как на flip.kz: «2 190 ₸». Своя функция вместо Intl.NumberFormat: Node и
// браузер могут взять разные данные ICU, и разметка не совпадёт при гидратации.
const DIGIT_GROUP_SEPARATOR = "\u202F";

export function formatPrice(value: number): string {
  const digits = String(Math.round(value)).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    DIGIT_GROUP_SEPARATOR,
  );

  return `${digits}\u00A0₸`;
}

export function getDiscountPercent(price: number, oldPrice?: number) {
  if (!oldPrice || oldPrice <= price) {
    return null;
  }

  return Math.round((1 - price / oldPrice) * 100);
}
