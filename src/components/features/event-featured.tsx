import Image from "next/image";
import type { EventView } from "@/lib/events";
import { EventCategoryTag, EventPlace, type EventLabels } from "./event-row";

type EventFeaturedProps = {
  event: EventView;
  labels: EventLabels;
  nextUp: string;
};

export function EventFeatured({ event, labels, nextUp }: EventFeaturedProps) {
  return (
    <article className="grid overflow-hidden border border-line bg-surface lg:grid-cols-[1.1fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden bg-foreground lg:aspect-auto lg:min-h-[32rem]">
        {event.image ? (
          <Image
            alt=""
            blurDataURL={event.lqip}
            className="object-cover"
            fill
            placeholder={event.lqip ? "blur" : "empty"}
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            src={event.image}
          />
        ) : null}
        <span className="absolute left-5 top-5 bg-background px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.26em] text-foreground">
          {nextUp}
        </span>
      </div>

      <div className="flex flex-col p-7 md:p-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <EventCategoryTag event={event} labels={labels} />
          {event.admission ? (
            <span className="text-xs text-muted">{event.admission}</span>
          ) : null}
        </div>

        <div className="mt-8 flex items-end gap-5">
          <p className="font-serif text-7xl font-medium leading-[0.8] md:text-8xl">
            {event.day}
          </p>
          <div className="pb-1">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">
              {event.monthLabel}
            </p>
            <p className="mt-1 text-sm capitalize text-muted">{event.weekday}</p>
          </div>
        </div>

        <h2 className="mt-8 font-serif text-4xl font-medium leading-[1.05] md:text-5xl">
          {event.title}
        </h2>

        <div className="mt-6 space-y-2 text-sm text-foreground/85">
          <div className="flex items-center gap-3">
            <svg aria-hidden="true" className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" strokeLinecap="round" />
            </svg>
            <p>{event.timeLabel}</p>
          </div>
          <div className="flex items-center gap-3">
            <svg aria-hidden="true" className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" strokeLinejoin="round" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            <p>
              <EventPlace event={event} />
            </p>
          </div>
        </div>

        <p className="mt-6 leading-7 text-muted">{event.description}</p>

        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          {event.registrationUrl ? (
            <a
              className="inline-flex items-center justify-center bg-foreground px-5 py-3.5 text-sm text-surface transition hover:bg-accent"
              href={event.registrationUrl}
            >
              {labels.register}
            </a>
          ) : null}
          <a
            className="inline-flex items-center justify-center border border-foreground/80 px-5 py-3.5 text-sm text-foreground transition hover:border-accent hover:text-accent"
            href={event.calendarUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {labels.addToCalendar}
          </a>
        </div>
      </div>
    </article>
  );
}
