---
name: sanity-content
description: Use whenever adding, changing or moving any visible content on the Artzone site, including page copy, headings, intros, paragraphs, CTAs with content-specific wording, contact details, facts, lists, images, or text from a .docx/brief the user supplies. All content lives in Sanity, never hardcoded in components or in messages/*.json. Also use when creating a new page or section, or when the user says "put this on the site", "use this text", "add this to the X page".
---

# All content lives in Sanity

The Artzone site is edited by non-developers in Sanity Studio. Any text, image or
detail a visitor reads as *content* must come from Sanity. Code holds layout only.

## What goes where

| Kind | Where |
|---|---|
| Page copy: titles, intros, body text, quotes, facts, summaries, CTA wording tied to the content, emails/phone numbers/WhatsApp, images | **Sanity** |
| Collections: artists, artworks, galleries, symposiums, events | **Sanity** (existing document types) |
| Interface chrome: nav labels, "View profile", "Visit gallery", form labels, empty states, a11y strings, date/plural formats | `messages/az.json` + `messages/en.json` |

If unsure, it's content → Sanity. Never add page copy to `messages/*.json`, and never
hardcode copy, emails or phone numbers in a `.tsx` file. If you find existing copy
in either place, move it to Sanity as part of the change you're making.

## Languages

The site is bilingual: **az** (default, required) and **en** (optional, falls back to az).
Every content field uses the shared locale objects in `sanity/schemaTypes/objects/`:

- `localeString`: short single-line text (titles, labels, button text)
- `localeText`: plain paragraph text (intros, leads, quotes)
- `localeBlockContent`: rich text (body copy; editors get paragraphs, h2, quote, bullets, bold/italic)
- `galleryFact`: `{label, value}` pair of localeStrings, reusable for any facts list

When the user supplies Azerbaijani text, also write the English translation, and vice
versa. Fix obvious Azerbaijani typos and tell the user which ones you changed.

## Recipe: content for a page or section

1. **Schema.** One-of-a-kind pages are *singleton* documents in
   `sanity/schemaTypes/documents/<name>Page.ts` (see `aboutPage.ts`,
   `galleriesPage.ts`, `artistsPage.ts`). Give fields clear titles and a `description`
   saying where they show up. Use `groups` when a document feeds more than one place
   (e.g. aboutPage's "Homepage section" tab). Add `preview: { prepare: () => ({ title }) }`.
2. **Register** the type in `sanity/schemaTypes/index.ts`. For a singleton, also add it to
   `singletonTypes` and to the "Pages" list in `sanity/structure.ts` with
   `.documentId("<name>Page")`. `sanity.config.ts` then removes create, duplicate and delete for it.
3. **Query** in `src/lib/sanity/queries.ts`: select singletons with `*[_id == "<name>Page"][0]`
   and wrap every locale field in the `localized("field")` helper. For arrays of locale
   objects, project each item (`arr[]{ "text": select($locale == "en" => coalesce(en, az), az) }`).
4. **Type** in `src/types/content.ts`: mark everything optional; rich text is `PortableTextBlock[]`.
5. **Fetcher** in `src/lib/sanity/fetchers.ts`: `get<Name>Page(locale)`, which returns `null` when
   `sanityClient` is null.
6. **Page.** Fetch in the server component and render rich text with
   `<RichText value={...} />` from `@/components/ui/rich-text`. Render each block only if
   its data exists, so an empty field never breaks the page. Derive `generateMetadata`
   title/description from the same document. Fall back to a `messages` *label* only for a
   heading that is also a nav label (e.g. `nav.galleries`).
7. **Seed the content** so the page isn't empty. Build the documents as NDJSON (fixed
   `_id` for singletons, `_key` on every array item, `_type` on locale objects; split body
   text into `block`s) in the scratchpad, then:
   ```sh
   SANITY_STUDIO_PROJECT_ID=q65sv7lf npx sanity dataset import <file>.ndjson production --missing
   ```
   `--missing` only creates documents that don't exist, so it never overwrites editor
   changes. To change an existing document, patch only the fields you mean to change, and
   confirm with the user first, because it's live content.
8. **Verify:** `npx sanity schema validate`, `npx tsc --noEmit`, `npx eslint src sanity`, then
   load the page in both `/` (az) and `/en/` on the dev server.

## Things to tell the user

- **Studio deploy:** the Studio is hosted separately. Schema changes only reach editors
  after `npx sanity deploy`, which changes the live Studio, so ask before running it.
- **Cache delay:** every Sanity-backed page sets `export const revalidate = 60`, so edits show within about a minute. A new page that reads Sanity must set it too, or it is built once at deploy and never refreshes.
- **Local env:** `.env.local` holds the project ID (`q65sv7lf`), the dataset (`production`)
  and a token. Never print the token or give it a `NEXT_PUBLIC_` name.
