"use client";

import { useTranslation } from "react-i18next";
import styles from "./SearchTitle.module.scss";

type SearchTitleProps = {
  query: string;
};

export function SearchTitle({ query }: SearchTitleProps) {
  const { t } = useTranslation();

  return <h1 className={styles.title}>{t("searchPage.title", { query })}</h1>;
}
