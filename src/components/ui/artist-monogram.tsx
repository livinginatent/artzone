const tones = ["bg-tan text-foreground", "bg-accent text-sand", "bg-sand text-accent"];

/** Stands in for a missing portrait: the artist's initials on a flat palette colour. */
export function ArtistMonogram({
  className = "text-8xl",
  index = 0,
  name,
}: {
  className?: string;
  index?: number;
  name: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <span
      aria-hidden="true"
      className={`flex h-full w-full items-center justify-center font-serif font-medium leading-none ${tones[index % tones.length]} ${className}`}
    >
      {initials}
    </span>
  );
}
