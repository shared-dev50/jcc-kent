import { defineArrayMember, defineField, defineType } from "sanity";

export const ministryType = defineType({
  name: "ministry",
  title: "Ministry",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Ministry Name",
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
      name: "subtitle",
      title: "Subtitle / Group Name",
      type: "string",
      description: "Optional secondary name for the ministry.",
    }),
    defineField({
      name: "leaders",
      title: "Ministry Leader(s)",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Short Summary",
      type: "text",
      rows: 4,
      description:
        "Overview shown on the homepage and ministries listing. Leave blank if not yet confirmed.",
      validation: (rule) => rule.max(600),
    }),
    defineField({
      name: "description",
      title: "Full Description",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "values",
      title: "Ministry Values (Optional)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "ministryValue",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "text",
              title: "Description",
              type: "text",
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "text",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "meetingSchedule",
      title: "Meeting Schedule",
      type: "string",
    }),
    defineField({
      name: "footerNote",
      title: "Additional Note / Main Events (Optional)",
      type: "string",
    }),
    defineField({
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              if (parent?.asset && !alt) {
                return "Alternative text is required when an image is uploaded.";
              }
              return true;
            }),
        }),
      ],
    }),
    defineField({
      name: "secondaryImage",
      title: "Secondary Image (Optional)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              if (parent?.asset && !alt) {
                return "Alternative text is required when an image is uploaded.";
              }
              return true;
            }),
        }),
      ],
    }),
    defineField({
      name: "isVisible",
      title: "Visible on Website",
      type: "boolean",
      description:
        "Uncheck to hide this ministry from public listings without deleting it.",
      initialValue: true,
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first in ministry listings.",
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "displayOrderAsc",
      by: [
        { field: "displayOrder", direction: "asc" },
        { field: "title", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "leaders",
      media: "featuredImage",
    },
  },
});
