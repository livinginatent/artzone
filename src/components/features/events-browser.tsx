"use client";

import { useState } from "react";
import type { EventView } from "@/lib/events";
import { EventRow, type EventLabels } from "./event-row";

type EventsBrowserProps = {
  allLabel: string;
  emptyMessage: string;
  events: EventView[];
  filterLabel: string;
  labels: EventLabels;
};

export function EventsBrowser({
  allLabel,
  emptyMessage,
  events,
  filterLabel,
  labels,
}: EventsBrowserProps) {
  const [category, setCategory] = useState<string | null>(null);
  const categories = Array.from(
    new Set(events.flatMap((event) => (event.category ? [event.category] : []))),
  );
  const visible = category
    ? events.filter((event) => event.category === category)
    : events;

  const months = visible.reduce<{ key: string; label: string; events: EventView[] }[]>(
    (groups, event) => {
      const last = groups.at(-1);
      if (last?.key === event.monthKey) {
        last.events.push(event);
      } else {
        groups.push({ key: event.monthKey, label: event.monthLabel, events: [event] });
      }
      return groups;
    },
    [],
  );

  const chipClass = (active: boolean) =>
    `shrink-0 border px-4 py-2 text-sm transition ${
      active
        ? "border-foreground bg-foreground text-surface"
        : "border-line bg-surface text-foreground/80 hover:border-foreground/40"
    }`;

  return (
    <div>
      {categories.length > 1 ? (
        <div
          aria-label={filterLabel}
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
        >
          <button
            aria-pressed={category === null}
            className={chipClass(category === null)}
            onClick={() => setCategory(null)}
            type="button"
          >
            {allLabel}
          </button>
          {categories.map((item) => (
            <button
              aria-pressed={category === item}
              className={chipClass(category === item)}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {labels.categories[item] ?? item}
            </button>
          ))}
        </div>
      ) : null}

      {months.length > 0 ? (
        months.map((month) => (
          <section className="mt-12" key={month.key}>
            <h3 className="border-b border-foreground pb-3 text-xs font-medium uppercase tracking-[0.3em] text-foreground">
              {month.label}
            </h3>
            {month.events.map((event) => (
              <EventRow event={event} key={event.key} labels={labels} />
            ))}
          </section>
        ))
      ) : (
        <p className="mt-10 border border-dashed border-line bg-surface/60 p-8 text-muted">
          {emptyMessage}
        </p>
      )}
    </div>
  );
}
