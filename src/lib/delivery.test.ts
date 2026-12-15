import { expect, it } from "vitest";
import { addDays, formatDeliveryDate } from "./delivery";

// 11 декабря 2026 — пятница.
const friday = new Date(2026, 11, 11);

it("ближняя дата с днём недели и верным предлогом", () => {
  expect(formatDeliveryDate(friday, 4, "ru")).toBe("во вторник, 15 декабря");
  expect(formatDeliveryDate(friday, 5, "ru")).toBe("в среду, 16 декабря");
});

it("дальняя дата без дня недели", () => {
  expect(formatDeliveryDate(friday, 12, "ru")).toBe("23 декабря");
});

it("переход через год", () => {
  expect(formatDeliveryDate(friday, 21, "ru")).toBe("1 января");
});

it("по-казахски день недели после даты", () => {
  expect(formatDeliveryDate(friday, 4, "kk")).toBe("15 желтоқсан, сейсенбі");
  expect(formatDeliveryDate(friday, 12, "kk")).toBe("23 желтоқсан");
});

it("addDays не меняет исходную дату", () => {
  const start = new Date(2026, 11, 11);
  addDays(start, 3);
  expect(start.getDate()).toBe(11);
});
