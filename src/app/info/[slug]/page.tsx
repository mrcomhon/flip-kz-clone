import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoView } from "@/components/info/InfoView";
import { infoPages, infoSlugs, isInfoSlug } from "@/data/infoPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return infoSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/info/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: isInfoSlug(slug) ? infoPages[slug].ru.title : undefined,
  };
}

export default async function InfoPage({ params }: PageProps<"/info/[slug]">) {
  const { slug } = await params;

  if (!isInfoSlug(slug)) {
    notFound();
  }

  return <InfoView slug={slug} />;
}
