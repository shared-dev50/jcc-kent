import { defineArrayMember, defineField, defineType } from "sanity";

export const sermonType = defineType({
  name: "sermon",
  title: "Sermon / Media",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date Preached / Published",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "speaker",
      title: "Speaker",
      type: "string",
    }),
    defineField({
      name: "series",
      title: "Series",
      type: "string",
    }),
    defineField({
      name: "scriptureReference",
      title: "Scripture Reference",
      type: "string",
    }),
    defineField({
      name: "videoUrl",
      title: "Video URL (YouTube / Vimeo)",
      type: "url",
    }),
    defineField({
      name: "audioUrl",
      title: "Audio URL",
      type: "url",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "notes",
      title: "Sermon Notes",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Date (Newest First)",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "speaker",
      media: "thumbnail",
    },
  },
});
