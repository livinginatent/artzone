import type { StructureResolver } from "sanity/structure";

/** Page documents that exist exactly once, with a fixed document ID. */
export const singletonTypes = ["homePage", "aboutPage", "galleriesPage", "artistsPage"];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Homepage")
                .id("homePage")
                .child(S.document().schemaType("homePage").documentId("homePage")),
              S.listItem()
                .title("About page")
                .id("aboutPage")
                .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
              S.listItem()
                .title("Galleries page")
                .id("galleriesPage")
                .child(S.document().schemaType("galleriesPage").documentId("galleriesPage")),
              S.listItem()
                .title("Artists page")
                .id("artistsPage")
                .child(S.document().schemaType("artistsPage").documentId("artistsPage")),
            ]),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !singletonTypes.includes(item.getId() ?? ""),
      ),
    ]);
