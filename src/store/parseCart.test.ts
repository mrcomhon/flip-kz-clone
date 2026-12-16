import { expect, it } from "vitest";
import { parseCart } from "./parseCart";

it("читает правильную запись", () => {
  expect(parseCart('[{"id":1,"quantity":2}]')).toEqual([
    { id: 1, quantity: 2 },
  ]);
});

it("испорченный JSON — пустая корзина", () => {
  expect(parseCart("[{")).toEqual([]);
});

it("не массив — пустая корзина", () => {
  expect(parseCart('{"id":1}')).toEqual([]);
});

it("пропускает записи с неверным количеством или id", () => {
  const text = JSON.stringify([
    { id: 1, quantity: 0 },
    { id: "2", quantity: 1 },
    { id: 3, quantity: 1.5 },
    null,
    { id: 4, quantity: 3 },
  ]);
  expect(parseCart(text)).toEqual([{ id: 4, quantity: 3 }]);
});
