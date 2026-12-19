import { Link } from "@/i18n/navigation";

type HomeIndexProps = {
  items: { href: string; title: string; text: string }[];
  label: string;
};

export function HomeIndex({ items, label }: HomeIndexProps) {
  return (
    <nav
      aria-label={label}
      className="grid grid-cols-2 border-l border-t border-line bg-background lg:grid-cols-4"
    >
      {items.map((item, index) => (
        <Link
          className="group flex min-h-44 flex-col justify-between gap-6 border-b border-r border-line p-5 transition hover:bg-surface sm:p-7"
          href={item.href}
          key={item.href}
        >
          <span className="flex items-center justify-between">
            <span className="font-serif text-lg italic text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
            >
              →
            </span>
          </span>
          <span>
            <span className="block font-serif text-2xl font-medium leading-none sm:text-3xl">
              {item.title}
            </span>
            <span className="mt-3 block min-h-12 text-sm leading-6 text-muted">{item.text}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
