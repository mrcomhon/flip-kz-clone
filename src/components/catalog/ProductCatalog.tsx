"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { TbAdjustmentsHorizontal, TbArrowsSort } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { Container } from "@/components/layout/Container";
import type { CategoryKey } from "@/data/categories";
import type { Product } from "@/data/productData";
import { CatalogFilters } from "./CatalogFilters";
import {
  parseProductQuery,
  sortKeys,
  type CatalogFacets,
  type FlagKey,
  type SortKey,
} from "./filterProducts";
import { ProductGrid } from "./ProductGrid";
import styles from "./ProductCatalog.module.scss";

export type CatalogKind = "all" | "category" | "search" | "actions" | "leaders";

// Что страница задаёт сама и что нельзя снять галочкой.
const LOCKED_FLAGS: Partial<Record<CatalogKind, FlagKey[]>> = {
  actions: ["discount"],
  leaders: ["leader"],
};

const DEFAULT_SORT: Partial<Record<CatalogKind, SortKey>> = {
  actions: "discount",
};

// Параметры адреса, которые меняет пользователь. «Сбросить» убирает их.
const FILTER_PARAMS = [
  "sub",
  "min",
  "max",
  "brand",
  "stock",
  "new",
  "leader",
  "discount",
  "reviews",
  "installment",
];

type CatalogData = {
  items: Product[];
  facets: CatalogFacets;
};

type ProductCatalogProps = {
  kind: CatalogKind;
  category?: CategoryKey;
  heading?: ReactNode;
};

// Страница списка товаров: раздел, весь каталог, поиск, акции, лидеры.
// Фильтры и сортировка живут в адресе страницы (ссылкой можно
// поделиться), а тот же адрес уходит в API — сервер фильтрует сам.
export function ProductCatalog({
  kind,
  category,
  heading,
}: ProductCatalogProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const titleId = useId();
  const [data, setData] = useState<CatalogData | null>(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const lockedFlags = useMemo(() => LOCKED_FLAGS[kind] ?? [], [kind]);
  const defaultSort = DEFAULT_SORT[kind] ?? "popular";
  const query = parseProductQuery(searchParams);
  const sort = query.sort ?? defaultSort;

  const apiParams = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) params.set("category", category);
    lockedFlags.forEach((flag) => params.set(flag, "1"));
    if (!params.has("sort")) params.set("sort", defaultSort);
    return params.toString();
  }, [searchParams, category, lockedFlags, defaultSort]);

  useEffect(() => {
    // Ответ на устаревший запрос не должен перетереть свежий.
    let isCurrent = true;

    async function load() {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/products?${apiParams}`);
        if (!response.ok) throw new Error("error");
        const result: CatalogData = await response.json();
        if (isCurrent) {
          setData(result);
          setIsError(false);
        }
      } catch {
        if (isCurrent) setIsError(true);
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }

    load();

    return () => {
      isCurrent = false;
    };
  }, [apiParams]);

  const updateParams = (change: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams.toString());
    change(params);
    const search = params.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, {
      scroll: false,
    });
  };

  const setOrDelete = (params: URLSearchParams, key: string, value: string) => {
    if (value) params.set(key, value);
    else params.delete(key);
  };

  const hasFilters = FILTER_PARAMS.some(
    (key) => searchParams.has(key) && !lockedFlags.includes(key as FlagKey),
  );

  const title =
    heading ??
    (kind === "category" && category
      ? t(`categories.${category}`)
      : kind === "actions"
        ? t("catalogPage.actionsTitle")
        : kind === "leaders"
          ? t("catalogPage.leadersTitle")
          : t("catalogPage.allTitle"));

  let message: string | null = null;
  if (isError) {
    message = t("product.error");
  } else if (!data) {
    message = t("product.loading");
  } else if (data.items.length === 0) {
    message =
      data.facets.total === 0 && kind !== "search"
        ? t("catalogPage.empty")
        : kind === "search" && !hasFilters
          ? t("product.notFound")
          : t("catalogPage.emptyFiltered");
  }

  return (
    <main>
      <Container className={styles.layout}>
        <aside
          className={clsx(styles.sidebar, isFiltersOpen && styles.sidebarOpen)}
          aria-label={t("catalogPage.filter")}
        >
          {data && (
            <CatalogFilters
              facets={data.facets}
              query={query}
              category={category}
              lockedFlags={lockedFlags}
              onToggleFlag={(flag, isOn) =>
                updateParams((params) =>
                  setOrDelete(params, flag, isOn ? "1" : ""),
                )
              }
              onToggleBrand={(brand, isOn) =>
                updateParams((params) => {
                  const rest = params
                    .getAll("brand")
                    .filter((name) => name !== brand);
                  params.delete("brand");
                  [...rest, ...(isOn ? [brand] : [])].forEach((name) =>
                    params.append("brand", name),
                  );
                })
              }
              onPriceChange={(min, max) =>
                updateParams((params) => {
                  setOrDelete(params, "min", min.replace(/\D/g, ""));
                  setOrDelete(params, "max", max.replace(/\D/g, ""));
                })
              }
            />
          )}
        </aside>

        <section className={styles.content} aria-labelledby={titleId}>
          <div id={titleId}>
            {typeof title === "string" ? (
              <h1 className={styles.title}>{title}</h1>
            ) : (
              title
            )}
          </div>

          <div className={styles.toolbar}>
            <label className={styles.sort}>
              <TbArrowsSort aria-hidden="true" />
              <span className="visually-hidden">{t("catalogPage.sort")}</span>
              <select
                value={sort}
                onChange={(event) =>
                  updateParams((params) =>
                    setOrDelete(
                      params,
                      "sort",
                      event.target.value === defaultSort
                        ? ""
                        : event.target.value,
                    ),
                  )
                }
              >
                {sortKeys.map((key) => (
                  <option key={key} value={key}>
                    {t(`catalogPage.sorts.${key}`)}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className={styles.filtersToggle}
              aria-expanded={isFiltersOpen}
              onClick={() => setIsFiltersOpen((isOpen) => !isOpen)}
            >
              <TbAdjustmentsHorizontal aria-hidden="true" />
              {t("catalogPage.showFilters")}
            </button>
            {data && data.items.length > 0 && (
              <p className={styles.found} aria-live="polite">
                {t("catalogPage.found", { count: data.items.length })}
              </p>
            )}
            {hasFilters && (
              <button
                type="button"
                className={styles.reset}
                onClick={() =>
                  updateParams((params) =>
                    FILTER_PARAMS.forEach((key) => params.delete(key)),
                  )
                }
              >
                {t("catalogPage.reset")}
              </button>
            )}
          </div>

          <div className={styles.results} aria-busy={isLoading}>
            {message ? (
              <p className={styles.notFound}>{message}</p>
            ) : (
              data && <ProductGrid products={data.items} />
            )}
          </div>
        </section>
      </Container>
    </main>
  );
}
