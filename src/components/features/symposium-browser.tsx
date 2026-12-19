"use client";

import { useSearchParams } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { symposiumsInPlace } from "@/lib/places";

type SymposiumBrowserProps = {
  allLabel: string;
  children: ReactNode;
  items: { slug: string; location?: string; card: ReactNode }[];
};

/**
 * Narrows the symposium list to one place with ?place=; otherwise shows children, the full list.
 * Cards arrive rendered by the server: browsers can lack Azerbaijani month names.
 */
export function SymposiumBrowser({ allLabel, children, items }: SymposiumBrowserProps) {
  const place = useSearchParams().get("place");
  const matches = place ? symposiumsInPlace(items, place) : [];

  if (matches.length === 0) return children;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
        <h2 className="font-serif text-3xl font-medium leading-tight">
          {place} <span className="text-muted">({matches.length})</span>
        </h2>
        <Link
          className="inline-flex min-h-11 items-center gap-2 text-sm text-accent transition-colors duration-150 hover:text-foreground"
          href="/symposiums"
        >
          {allLabel}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map(({ card, slug }) => (
          <Fragment key={slug}>{card}</Fragment>
        ))}
      </div>
    </>
  );
}
