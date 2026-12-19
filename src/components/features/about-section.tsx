import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import type { RichTextSection } from "@/lib/rich-text";

// Backgrounds repeat in this order, so neighbouring sections always read as separate.
const tones = [
  { section: "border-t border-line", number: "text-accent", text: "text-muted" },
  { section: "border-y border-line bg-surface", number: "text-accent", text: "text-muted" },
  { section: "", number: "text-accent", text: "text-muted" },
  {
    section: "surface-dark bg-foreground text-surface",
    number: "text-tan",
    text: "text-sand [&_blockquote]:text-inherit [&_strong]:text-inherit",
  },
];

/** One chapter: a single paragraph sits beside its heading, longer text runs in two columns below. */
export function AboutSection({ index, section }: { index: number; section: RichTextSection }) {
  const tone = tones[index % tones.length];
  const isShort = section.blocks.length < 2;

  return (
    <section className={`py-16 md:py-24 ${tone.section}`}>
      <Container>
        <div className={isShort ? "grid gap-8 lg:grid-cols-2 lg:gap-16" : "grid gap-8 md:gap-12"}>
          {section.title ? (
            <div>
              <p aria-hidden="true" className={`font-serif text-xl italic leading-none ${tone.number}`}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-4 max-w-2xl text-balance font-serif text-4xl font-medium leading-none md:text-6xl">
                {section.title}
              </h2>
            </div>
          ) : null}
          <RichText
            className={`leading-8 ${isShort ? "" : "md:grid md:grid-cols-2 md:gap-x-16 md:gap-y-8"} ${tone.text}`}
            value={section.blocks}
          />
        </div>
      </Container>
    </section>
  );
}
