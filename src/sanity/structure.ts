import type { StructureResolver } from "sanity/structure";

import { SINGLETON_TYPES } from "./schemaTypes";

const STRUCTURED_TYPES = new Set<string>([
  ...SINGLETON_TYPES,
  "ministry",
  "event",
  "sermon",
  "announcement",
]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("JCC Kent Studio")
    .items([
      S.listItem()
        .title("Homepage")
        .id("homePage")
        .child(
          S.document()
            .schemaType("homePage")
            .documentId("homePage")
            .title("Homepage"),
        ),
      S.listItem()
        .title("About Page")
        .id("aboutPage")
        .child(
          S.document()
            .schemaType("aboutPage")
            .documentId("aboutPage")
            .title("About Page"),
        ),
      S.divider(),
      S.listItem()
        .title("Ministries")
        .schemaType("ministry")
        .child(
          S.documentTypeList("ministry")
            .title("Ministries")
            .defaultOrdering([
              { field: "displayOrder", direction: "asc" },
              { field: "title", direction: "asc" },
            ]),
        ),
      S.listItem()
        .title("Events")
        .schemaType("event")
        .child(
          S.documentTypeList("event")
            .title("Events")
            .defaultOrdering([
              { field: "displayOrder", direction: "asc" },
              { field: "title", direction: "asc" },
            ]),
        ),
      S.listItem()
        .title("Sermons & Media")
        .schemaType("sermon")
        .child(
          S.documentTypeList("sermon")
            .title("Sermons & Media")
            .defaultOrdering([{ field: "date", direction: "desc" }]),
        ),
      S.listItem()
        .title("Announcements")
        .schemaType("announcement")
        .child(
          S.documentTypeList("announcement")
            .title("Announcements")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.divider(),
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Site Settings"),
        ),
      ...S.documentTypeListItems().filter(
        (item) => !STRUCTURED_TYPES.has(item.getId() ?? ""),
      ),
    ]);
