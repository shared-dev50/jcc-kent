import { defineArrayMember, defineField, defineType } from "sanity";

export const eventType = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Event Title",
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
      name: "startDate",
      title: "Start Date & Time (Optional)",
      type: "datetime",
      description:
        "Use the date/time picker for scheduled events (East Africa Time, Africa/Nairobi). Leave blank for recurring annual events without a confirmed date.",
      options: {
        dateFormat: "YYYY-MM-DD",
        timeFormat: "h:mm A",
        timeStep: 15,
        displayTimeZone: "Africa/Nairobi",
      },
    }),
    defineField({
      name: "endDate",
      title: "End Date & Time (Optional)",
      type: "datetime",
      description: "Optional closing date/time (East Africa Time, Africa/Nairobi).",
      options: {
        dateFormat: "YYYY-MM-DD",
        timeFormat: "h:mm A",
        timeStep: 15,
        displayTimeZone: "Africa/Nairobi",
      },
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const parent = context.parent as { startDate?: string } | undefined;
          if (!endDate || !parent?.startDate) {
            return true;
          }
          return new Date(endDate) >= new Date(parent.startDate)
            ? true
            : "End date & time must be on or after the start date & time.";
        }),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(260),
    }),
    defineField({
      name: "description",
      title: "Details",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "externalUrl",
      title: "External Website URL (Optional)",
      type: "url",
      description:
        "Set only when clicking this event should open a dedicated external website instead of an internal page.",
      validation: (rule) =>
        rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "registrationUrl",
      title: "Registration / Info URL (Optional)",
      type: "url",
      validation: (rule) =>
        rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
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
      name: "isFeatured",
      title: "Feature on Homepage",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "isVisible",
      title: "Visible on Website",
      type: "boolean",
      description:
        "Uncheck to hide this event from public listings without deleting it.",
      initialValue: true,
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first in event listings.",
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
    {
      title: "Start Date (Upcoming First)",
      name: "startDateAsc",
      by: [{ field: "startDate", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "startDate",
      media: "featuredImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled Event",
        subtitle: subtitle || "Annual gathering (date TBD)",
        media,
      };
    },
  },
});
