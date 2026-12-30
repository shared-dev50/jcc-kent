import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "churchName",
      title: "Church Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortName",
      title: "Short Name",
      type: "string",
      description: "Optional abbreviated name used in compact navigation or titles.",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
    }),
    defineField({
      name: "footerBlurb",
      title: "Footer Introduction",
      type: "text",
      rows: 3,
      description: "Short welcoming text displayed in the site footer.",
    }),
    defineField({
      name: "logo",
      title: "Logo",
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
                return "Alternative text is required when a logo image is uploaded.";
              }
              return true;
            }),
        }),
      ],
    }),
    defineField({
      name: "serviceTimes",
      title: "Service Times",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "serviceTime",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "schedule",
              title: "Day & Time",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "notes",
              title: "Notes",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "schedule",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "address",
      title: "Primary Street Address",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "addresses",
      title: "Church Addresses",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "givingUrl",
      title: "Online Giving URL",
      type: "url",
      validation: (rule) =>
        rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "Facebook", value: "facebook" },
                  { title: "Instagram", value: "instagram" },
                  { title: "YouTube", value: "youtube" },
                  { title: "X / Twitter", value: "x" },
                  { title: "TikTok", value: "tiktok" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "Profile URL",
              type: "url",
              description: "Use full https:// URL or # as a temporary placeholder.",
              validation: (rule) =>
                rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
            }),
          ],
          preview: {
            select: {
              title: "platform",
              subtitle: "url",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "seoDescription",
      title: "Default SEO Description",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: "churchName",
    },
    prepare({ title }) {
      return {
        title: title || "Site Settings",
      };
    },
  },
});
