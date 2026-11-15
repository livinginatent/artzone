import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-6 font-serif text-3xl font-medium leading-tight text-foreground">
        {children}
      </h2>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent pl-5 font-serif text-2xl leading-snug text-foreground">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-5">{children}</ul>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  },
};

type RichTextProps = {
  value?: PortableTextBlock[] | null;
  className?: string;
};

/** Renders Sanity rich text (localeBlockContent) as stacked paragraphs. */
export function RichText({ value, className = "" }: RichTextProps) {
  if (!value?.length) return null;

  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <PortableText components={components} value={value} />
    </div>
  );
}
