import { Link } from "@/i18n/navigation";

type HomeIndexProps = {
  items: { href: string; title: string; text?: string }[];
  label: string;
};

/** Four identical, centred panels. Subgrid keeps titles, text and arrows level across each row. */
export function HomeIndex({ items, label }: HomeIndexProps) {
  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
        {items.map((item, index) => (
          <li className="row-span-4 grid grid-rows-subgrid" key={item.href}>
            <Link
              className="group row-span-4 grid grid-rows-subgrid justify-items-center gap-y-0 bg-background px-2 py-7 text-center transition-colors duration-200 ease-out hover:bg-foreground focus-visible:z-10 active:bg-ink-raised sm:px-6 sm:py-9 lg:px-4"
              href={item.href}
            >
              <span
                aria-hidden="true"
                className="font-serif text-lg italic leading-none text-accent transition-colors duration-200 group-hover:text-tan"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-4 font-serif text-xl font-medium leading-none transition-colors duration-200 group-hover:text-surface min-[360px]:text-2xl sm:text-4xl lg:text-3xl xl:text-4xl">
                {item.title}
              </span>
              <span className="mt-3 max-w-[13rem] text-balance text-sm leading-6 text-muted transition-colors duration-200 group-hover:text-sand">
                {item.text}
              </span>
              <span
                aria-hidden="true"
                className="mt-6 flex size-10 items-center justify-center self-end rounded-full border border-line text-accent transition-colors duration-200 group-hover:border-tan group-hover:text-surface"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
