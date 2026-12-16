import { expect, it } from "vitest";
import cartReducer, {
  addToCart,
  clearCart,
  hydrateCart,
  removeFromCart,
  setQuantity,
} from "./cartSlice";

it("добавляет новый товар с количеством 1", () => {
  const after = cartReducer({ items: [], isHydrated: true }, addToCart(3));
  expect(after.items).toEqual([{ id: 3, quantity: 1 }]);
});

it("повторное добавление увеличивает количество", () => {
  const before = { items: [{ id: 3, quantity: 1 }], isHydrated: true };
  const after = cartReducer(before, addToCart(3));
  expect(after.items).toEqual([{ id: 3, quantity: 2 }]);
});

it("количество не опускается ниже одного", () => {
  const before = { items: [{ id: 3, quantity: 2 }], isHydrated: true };
  const after = cartReducer(before, setQuantity({ id: 3, quantity: 0 }));
  expect(after.items).toEqual([{ id: 3, quantity: 1 }]);
});

it("убирает товар и не трогает остальные", () => {
  const before = {
    items: [
      { id: 3, quantity: 1 },
      { id: 5, quantity: 2 },
    ],
    isHydrated: true,
  };
  const after = cartReducer(before, removeFromCart(3));
  expect(after.items).toEqual([{ id: 5, quantity: 2 }]);
});

it("очищает корзину", () => {
  const before = { items: [{ id: 3, quantity: 1 }], isHydrated: true };
  expect(cartReducer(before, clearCart()).items).toEqual([]);
});

it("кладёт в хранилище корзину из localStorage", () => {
  const after = cartReducer(
    { items: [], isHydrated: false },
    hydrateCart([{ id: 1, quantity: 2 }]),
  );
  expect(after).toEqual({ items: [{ id: 1, quantity: 2 }], isHydrated: true });
});
