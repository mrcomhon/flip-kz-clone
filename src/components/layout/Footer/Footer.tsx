"use client";

import { Container } from "@/components/layout/Container";
import styles from "./Footer.module.scss";
import QR from "@/assets/footer/qr-app.svg?react";
import GooglePlay from "@/assets/footer/google-play.svg?react";
import AppStore from "@/assets/footer/app-store.svg?react";
import Telegram from "@/assets/footer/telegram.svg?react";
import Instagram from "@/assets/footer/instagram.svg?react";
import Tiktok from "@/assets/footer/tiktok.svg?react";
import Threads from "@/assets/footer/threads.svg?react";
import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/locales/ru";

type FooterLink = {
  key: string;
  href: string;
  label: keyof Locale["footer"]["links"];
};

type FooterColumn = {
  key: string;
  links: FooterLink[];
};

type SVGIcon = ComponentType<SVGProps<SVGSVGElement>>;

type FooterSocial = {
  key: string;
  href: string;
  label: string;
  src: SVGIcon;
};

const columns: FooterColumn[] = [
  {
    key: "first",
    links: [
      {
        key: "help",
        href: "/info/help",
        label: "help",
      },
      {
        key: "delivery",
        href: "/info/delivery",
        label: "delivery",
      },
      {
        key: "return",
        href: "/info/return",
        label: "return",
      },
      {
        key: "gift",
        href: "/info/gift-cards",
        label: "gift",
      },
    ],
  },
  {
    key: "second",
    links: [
      {
        key: "about",
        href: "/info/about",
        label: "about",
      },
      {
        key: "contacts",
        href: "/info/contacts",
        label: "contacts",
      },
      {
        key: "job",
        href: "/info/jobs",
        label: "job",
      },
    ],
  },
  {
    key: "third",
    links: [
      {
        key: "orders",
        href: "/info/parcels",
        label: "orders",
      },
      {
        key: "business",
        href: "/info/business",
        label: "business",
      },
      {
        key: "point",
        href: "/info/flip-point",
        label: "point",
      },
      {
        key: "seller",
        href: "/info/sell",
        label: "seller",
      },
    ],
  },
];

const allLinks = columns.flatMap((column) => column.links);

const socials: FooterSocial[] = [
  {
    key: "telegram",
    href: "#",
    label: "Telegram",
    src: Telegram,
  },
  {
    key: "instagram",
    href: "#",
    label: "Instagram",
    src: Instagram,
  },
  {
    key: "tiktok",
    href: "#",
    label: "TikTok",
    src: Tiktok,
  },
  {
    key: "threads",
    href: "#",
    label: "Threads",
    src: Threads,
  },
];

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.limit}>
          <div className={styles.footerFlex}>
            {columns.map((column) => (
              <ul key={column.key} className={styles.anchorList} role="list">
                {column.links.map((link) => {
                  return (
                    <li key={link.key}>
                      <Link href={link.href}>
                        {t(`footer.links.${link.label}`)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ))}

            <ul className={styles.mobileList} role="list">
              {allLinks.map((link) => (
                <li key={link.key}>
                  <Link href={link.href}>
                    {t(`footer.links.${link.label}`)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className={styles.mobileApps}>
              <a href="#">
                <AppStore
                  className={styles.appStore}
                  aria-hidden="true"
                  focusable="false"
                />
                <span>{t("footer.download.appStore")}</span>
              </a>
              <a href="#">
                <GooglePlay
                  className={styles.googlePlay}
                  aria-hidden="true"
                  focusable="false"
                />
                <span>{t("footer.download.googlePlay")}</span>
              </a>
            </div>

            <nav
              className={styles.soc1als}
              aria-label={t("footer.socials.ariaLabel")}
            >
              <ul role="list">
                {socials.map((social) => {
                  const Icon = social.src;

                  return (
                    <li key={social.key}>
                      <a
                        className={styles.soc1al}
                        href={social.href}
                        aria-label={social.label}
                      >
                        <Icon
                          className={styles.soc1alIcon}
                          aria-hidden="true"
                          focusable="false"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={styles.download}>
              <QR className={styles.qr} aria-hidden="true" focusable="false" />

              <div className={styles.contentBlock}>
                <p>{t("footer.download.prompt")}</p>
                <div className={styles.app}>
                  <a href="#" aria-label={t("footer.download.googlePlay")}>
                    <GooglePlay
                      className={styles.googlePlay}
                      aria-hidden="true"
                      focusable="false"
                    />
                  </a>
                  <a href="#" aria-label={t("footer.download.appStore")}>
                    <AppStore
                      className={styles.appStore}
                      aria-hidden="true"
                      focusable="false"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <p className={styles.copyright}>{t("footer.copyright")}</p>
        </div>
      </Container>
    </footer>
  );
}
