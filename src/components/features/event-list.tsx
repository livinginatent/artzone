import type { Event } from "@/types/content";

type EventListProps = {
  events: Event[];
};

export function EventList({ events }: EventListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {events.map((event) => (
        <article className="border border-line bg-surface p-6" key={event.title}>
          <p className="text-sm uppercase tracking-[0.22em] text-muted">
            {event.date}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium">{event.title}</h2>
          <p className="mt-2 text-sm text-accent">{event.location}</p>
          <p className="mt-4 leading-7 text-muted">{event.description}</p>
        </article>
      ))}
    </div>
  );
}
