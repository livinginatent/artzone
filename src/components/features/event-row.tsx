import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { EventView } from "@/lib/events";

export type EventLabels = {
  addToCalendar: string;
  register: string;
  categories: Record<string, string>;
};

type EventRowProps = {
  event: EventView;
  labels: EventLabels;
  variant?: "full" | "compact" | "past";
};

export function EventCategoryTag({
  event,
  labels,
}: {
  event: EventView;
  labels: EventLabels;
}) {
  if (!event.category) return null;

  return (
    <span className="inline-flex border border-accent/40 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-accent">
      {labels.categories[event.category] ?? event.category}
    </span>
  );
}

export function EventPlace({ event }: { event: EventView }) {
  if (event.gallery) {
    return (
      <Link
        className="underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent"
        href={`/galleries/${event.gallery.slug}`}
      >
        {event.location}
      </Link>
    );
  }

  return <>{event.location}</>;
}

export function EventRow({ event, labels, variant = "full" }: EventRowProps) {
  const isPast = variant === "past";
  const isFull = variant === "full";

  return (
    <article
      className={`grid grid-cols-[4rem_1fr] gap-x-5 gap-y-5 border-b border-line py-8 sm:grid-cols-[5.5rem_1fr] md:gap-x-8 ${
        isFull ? "md:grid-cols-[5.5rem_1fr_15rem]" : ""
      } ${isPast ? "md:grid-cols-[5.5rem_1fr_9rem]" : ""}`}
    >
      <div className={isPast ? "text-muted" : ""}>
        <p className="font-serif text-5xl font-medium leading-none md:text-6xl">
          {event.day}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted">
          {event.monthShort}
        </p>
        <p className="mt-1 hidden text-xs text-muted sm:block">{event.weekday}</p>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <EventCategoryTag event={event} labels={labels} />
          {event.admission && !isPast ? (
            <span className="text-xs text-muted">{event.admission}</span>
          ) : null}
        </div>
        <h3
          className={`mt-3 font-serif font-medium leading-tight ${
            variant === "compact" ? "text-2xl md:text-3xl" : "text-2xl md:text-[2rem]"
          } ${isPast ? "text-foreground/70" : ""}`}
        >
          {event.title}
        </h3>
        <p className="mt-2 text-sm text-foreground/80">
          {event.timeLabel}
          <span aria-hidden="true" className="mx-2 text-line">
            |
          </span>
          <EventPlace event={event} />
        </p>
        {isFull ? (
          <>
            <p className="mt-4 max-w-2xl leading-7 text-muted">{event.description}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {event.registrationUrl ? (
                <a
                  className="inline-flex items-center gap-1.5 text-accent transition hover:text-foreground"
                  href={event.registrationUrl}
                >
                  {labels.register}
                  <span aria-hidden="true">→</span>
                </a>
              ) : null}
              <a
                className="inline-flex items-center gap-1.5 text-foreground/80 transition hover:text-accent"
                href={event.calendarUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {labels.addToCalendar}
                <span aria-hidden="true">+</span>
              </a>
            </div>
          </>
        ) : null}
      </div>

      {event.image && variant !== "compact" ? (
        <div
          className={`relative col-start-2 overflow-hidden bg-line md:col-start-auto ${
            isPast
              ? "hidden aspect-square grayscale md:block"
              : "aspect-[16/10] md:aspect-[4/3]"
          }`}
        >
          <Image
            alt=""
            blurDataURL={event.lqip}
            className="object-cover"
            fill
            placeholder={event.lqip ? "blur" : "empty"}
            sizes={isPast ? "9rem" : "(min-width: 768px) 15rem, 80vw"}
            src={event.image}
          />
        </div>
      ) : null}
    </article>
  );
}
