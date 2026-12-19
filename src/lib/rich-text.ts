import type { PortableTextBlock } from "@portabletext/types";

export type RichTextSection = {
  key: string;
  title?: string;
  blocks: PortableTextBlock[];
};

/** Starts a new section at every "Heading" block. Text before the first heading has no title. */
export function splitSections(value?: PortableTextBlock[] | null): RichTextSection[] {
  const sections: RichTextSection[] = [];

  for (const [index, block] of (value ?? []).entries()) {
    const key = block._key ?? String(index);

    if (block.style === "h2") {
      const title = block.children.map((child) => ("text" in child ? child.text : "")).join("");
      sections.push({ key, title, blocks: [] });
    } else if (sections.length > 0) {
      sections[sections.length - 1].blocks.push(block);
    } else {
      sections.push({ key, blocks: [block] });
    }
  }

  return sections;
}
