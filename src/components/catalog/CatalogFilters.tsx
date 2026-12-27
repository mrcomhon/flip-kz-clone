"use client";

import clsx from "clsx";
import Link from "next/link";
import { useId, type FormEvent } from "react";
import { TbCheck } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import { isCategoryKey, type CategoryKey } from "@/data/categories";
import {
  flagKeys,
  type CatalogFacets,
  type FlagKey,
  type ProductQuery,
} from "./filterProducts";
import styles from "./CatalogFilters.module.scss";

type CatalogFiltersProps = {
  facets: CatalogFacets;
  query: ProductQuery;
  category?: CategoryKey;
  // Галочки, которые задаёт сама страница: на «Акциях» скидка есть всегда.
  lockedFlags: FlagKey[];
  onToggleFlag: (flag: FlagKey, isOn: boolean) => void;
  onToggleBrand: (brand: string, isOn: boolean) => void;
  onPriceChange: (min: string, max: string) => void;
};

// Левая колонка страницы раздела и поиска, как на flip.kz: галочки
// с числом товаров, разделы, цена «от — до» и бренды.
export function CatalogFilters({
  facets,
  query,
  category,
  lockedFlags,
  onToggleFlag,
  onToggleBrand,
  onPriceChange,
}: CatalogFiltersProps) {
  const { t } = useTranslation();
  const sectionsId = useId();
  const flags = query.flags ?? [];
  const brands = query.brands ?? [];

  const applyPrice = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onPriceChange(String(data.get("min") ?? ""), String(data.get("max") ?? ""));
  };

  return (
    <div className={styles.filters}>
      <fieldset className={styles.group}>
        <legend className={styles.groupTitle}>{t("catalogPage.filter")}</legend>
        {flagKeys
          .filter((flag) => !lockedFlags.includes(flag))
          .map((flag) => {
            const isChecked = flags.includes(flag);

            return (
              <label key={flag} className={styles.check}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  disabled={!isChecked && facets.flags[flag] === 0}
                  onChange={(event) => onToggleFlag(flag, event.target.checked)}
                />
                <span>{t(`catalogPage.flags.${flag}`)}</span>
                <span className={styles.count}>{facets.flags[flag]}</span>
              </label>
            );
          })}
      </fieldset>

      <nav className={styles.group} aria-labelledby={sectionsId}>
        <h2 id={sectionsId} className={styles.groupTitle}>
          {t("catalogPage.sections")}
        </h2>
        {category ? (
          <>
            <Link
              href={`/catalog/${category}`}
              className={clsx(
                styles.section,
                !query.subcategory && styles.active,
              )}
              aria-current={!query.subcategory ? "page" : undefined}
            >
              {t(`categories.${category}`)}
            </Link>
            <ul role="list" className={styles.list}>
              {facets.subcategories.map((sub) => {
                const isActive = query.subcategory === sub.name;

                return (
                  <li key={sub.name}>
                    <Link
                      href={`/catalog/${category}?sub=${encodeURIComponent(sub.name)}`}
                      className={clsx(styles.link, isActive && styles.active)}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {sub.name}
                    </Link>{" "}
                    <span className={styles.count}>{sub.count}</span>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <ul role="list" className={styles.list}>
            {facets.categories.map(({ name, count }) =>
              isCategoryKey(name) ? (
                <li key={name}>
                  <Link href={`/catalog/${name}`} className={styles.link}>
                    {t(`categories.${name}`)}
                  </Link>{" "}
                  <span className={styles.count}>{count}</span>
                </li>
              ) : null,
            )}
          </ul>
        )}
      </nav>

      {facets.price && (
        <form
          // Новый ключ — новые поля: после «Сбросить» в них не остаются
          // старые числа.
          key={`${query.minPrice ?? ""}-${query.maxPrice ?? ""}`}
          className={styles.group}
          onSubmit={applyPrice}
        >
          <fieldset className={styles.priceFields}>
            <legend className={styles.groupTitle}>
              {t("catalogPage.price")}
            </legend>
            <label className={styles.priceLabel}>
              {t("catalogPage.from")}
              <input
                className={styles.priceInput}
                name="min"
                inputMode="numeric"
                pattern="[0-9]*"
                defaultValue={query.minPrice ?? ""}
                placeholder={String(facets.price.min)}
              />
            </label>
            <label className={styles.priceLabel}>
              {t("catalogPage.to")}
              <input
                className={styles.priceInput}
                name="max"
                inputMode="numeric"
                pattern="[0-9]*"
                defaultValue={query.maxPrice ?? ""}
                placeholder={String(facets.price.max)}
              />
            </label>
            <button
              type="submit"
              className={styles.applyPrice}
              aria-label={t("catalogPage.applyPrice")}
            >
              <TbCheck aria-hidden="true" />
            </button>
          </fieldset>
        </form>
      )}

      {facets.brands.length > 0 && (
        <fieldset className={styles.group}>
          <legend className={styles.groupTitle}>
            {t("catalogPage.brands")}
          </legend>
          {facets.brands.map((brand) => (
            <label key={brand.name} className={styles.check}>
              <input
                type="checkbox"
                checked={brands.includes(brand.name)}
                onChange={(event) =>
                  onToggleBrand(brand.name, event.target.checked)
                }
              />
              <span>{brand.name}</span>
              <span className={styles.count}>{brand.count}</span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
