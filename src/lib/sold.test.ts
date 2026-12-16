import { expect, it } from "vitest";
import { formatSold } from "./sold";

it("округляет вниз до ступени", () => {
  expect(formatSold(4120)).toBe("1000+");
  expect(formatSold(640)).toBe("500+");
  expect(formatSold(50)).toBe("50+");
});

it("маленькие числа показывает как есть", () => {
  expect(formatSold(7)).toBe("7");
  expect(formatSold(0)).toBe("0");
});
