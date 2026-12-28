import { expect, it } from "vitest";
import { infoPages, infoSlugs, isInfoSlug } from "./infoPages";

it("у каждой страницы есть заголовок и текст на обоих языках", () => {
  for (const slug of infoSlugs) {
    for (const language of ["ru", "kk"] as const) {
      const page = infoPages[slug][language];
      expect(page.title.length, `${slug} ${language}`).toBeGreaterThan(0);
      expect(page.paragraphs.length, `${slug} ${language}`).toBeGreaterThan(0);
    }
  }
});

it("на казахском столько же абзацев, сколько на русском", () => {
  for (const slug of infoSlugs) {
    expect(infoPages[slug].kk.paragraphs.length, slug).toBe(
      infoPages[slug].ru.paragraphs.length,
    );
  }
});

it("неизвестный адрес не считается страницей", () => {
  expect(isInfoSlug("help")).toBe(true);
  expect(isInfoSlug("admin")).toBe(false);
});
