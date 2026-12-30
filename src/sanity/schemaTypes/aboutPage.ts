import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({
      name: "heroEyebrow",
      title: "Opening Hero Eyebrow",
      type: "string",
    }),
    defineField({
      name: "introHeading",
      title: "Introduction Heading",
      type: "string",
    }),
    defineField({
      name: "heroImage",
      title: "Opening Hero Background Image",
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
    defineField({
      name: "introBody",
      title: "Introduction Paragraphs",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "introImage",
      title: "Introduction Photograph",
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
    defineField({
      name: "missionHeading",
      title: "Mission Heading",
      type: "string",
    }),
    defineField({
      name: "missionBody",
      title: "Mission Statement",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "visionHeading",
      title: "Vision Heading",
      type: "string",
    }),
    defineField({
      name: "visionIntro",
      title: "Vision Introduction",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "visionPillars",
      title: "Vision Pillars",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "statementOfFaithSummary",
      title: "Statement of Faith Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "beliefsHeading",
      title: "What We Believe Heading",
      type: "string",
    }),
    defineField({
      name: "beliefsIntro",
      title: "What We Believe Intro",
      type: "string",
    }),
    defineField({
      name: "beliefs",
      title: "Doctrinal Statements",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
    }),
    defineField({
      name: "pastorHeading",
      title: "Meet Our Pastor Heading",
      type: "string",
    }),
    defineField({
      name: "pastorBio",
      title: "Pastor Biography",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "pastorImage",
      title: "Pastor Photograph",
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
    defineField({
      name: "pastorSecondaryImage",
      title: "Pastoral Leadership Photograph (Second)",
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
    defineField({
      name: "pastorThirdImage",
      title: "Pastoral Leadership Photograph (Third)",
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
    defineField({
      name: "getInvolvedSection",
      title: "Get Involved Banner Section",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
        }),
        defineField({
          name: "description",
          title: "Description",
          type: "text",
          rows: 4,
        }),
        defineField({
          name: "ctaLabel",
          title: "Button Label",
          type: "string",
        }),
        defineField({
          name: "ctaUrl",
          title: "Button URL",
          type: "url",
          validation: (rule) =>
            rule.uri({ allowRelative: true, scheme: ["http", "https"] }),
        }),
        defineField({
          name: "backgroundImage",
          title: "Background Image",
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
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "About Page Content",
      };
    },
  },
});
