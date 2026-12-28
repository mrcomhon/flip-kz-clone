"use client";

import clsx from "clsx";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/layout/Container";
import {
  infoPages,
  infoSlugs,
  REPOSITORY_URL,
  type InfoGroup,
  type InfoSlug,
} from "@/data/infoPages";
import { toLanguage } from "@/lib/delivery";
import styles from "./InfoView.module.scss";

const groups: InfoGroup[] = ["buyers", "company", "partners"];

type InfoViewProps = {
  slug: InfoSlug;
};

export function InfoView({ slug }: InfoViewProps) {
  const { t, i18n } = useTranslation();
  const language = toLanguage(i18n.language);
  const page = infoPages[slug][language];

  return (
    <main>
      <Container className={styles.layout}>
        <nav className={styles.nav} aria-label={t("infoPage.nav")}>
          {groups.map((group) => (
            <div key={group} className={styles.group}>
              <h2 className={styles.groupTitle}>
                {t(`infoPage.groups.${group}`)}
              </h2>
              <ul role="list" className={styles.list}>
                {infoSlugs
                  .filter((item) => infoPages[item].group === group)
                  .map((item) => (
                    <li key={item}>
                      <Link
                        href={`/info/${item}`}
                        className={clsx(
                          styles.link,
                          item === slug && styles.active,
                        )}
                        aria-current={item === slug ? "page" : undefined}
                      >
                        {infoPages[item][language].title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>

        <article className={styles.article}>
          <h1 className={styles.title}>{page.title}</h1>
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
          {slug === "contacts" && (
            <p className={styles.paragraph}>
              <a href={REPOSITORY_URL} className={styles.external}>
                {t("infoPage.repository")}
              </a>
            </p>
          )}
        </article>
      </Container>
    </main>
  );
}
