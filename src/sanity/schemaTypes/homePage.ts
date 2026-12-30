import { defineArrayMember, defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "heroSlides",
      title: "Hero Slides",
      type: "array",
      description:
        "Full-viewport photographic slides displayed in the homepage hero.",
      of: [
        defineArrayMember({
          type: "object",
          name: "heroSlide",
          fields: [
            defineField({
              name: "eyebrow",
              title: "Eyebrow",
              type: "string",
            }),
            defineField({
              name: "headline",
              title: "Headline",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "subheadline",
              title: "Subheadline",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "videoUrl",
              title: "Background Video Path or URL (Optional)",
              type: "string",
              description:
                "Optional video asset path or URL for the full-screen homepage hero (defaults to /videos/video.mp4).",
            }),
            defineField({
              name: "image",
              title: "Background / Poster Image",
              type: "image",
              options: { hotspot: true },
              fields: [
                defineField({
                  name: "alt",
                  title: "Alternative Text",
                  type: "string",
                  validation: (rule) => rule.required(),
                }),
              ],
            }),
            defineField({
              name: "primaryCtaLabel",
              title: "Primary Button Label",
              type: "string",
            }),
            defineField({
              name: "primaryCtaHref",
              title: "Primary Button Link",
              type: "string",
            }),
            defineField({
              name: "secondaryCtaLabel",
              title: "Secondary Button Label",
              type: "string",
            }),
            defineField({
              name: "secondaryCtaHref",
              title: "Secondary Button Link",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "headline",
              subtitle: "eyebrow",
              media: "image",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "welcomeSection",
      title: "Our Heartbeat / Welcome Section",
      type: "object",
      description:
        "Shared Welcome / Our Heartbeat heading and photograph used on the About Us page.",
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
        }),
        defineField({
          name: "body",
          title: "Body",
          type: "array",
          of: [defineArrayMember({ type: "block" })],
        }),
        defineField({
          name: "image",
          title: "Photograph",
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
      name: "featuredMinistries",
      title: "Featured Ministries",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "ministry" }],
        }),
      ],
    }),
    defineField({
      name: "featuredEvents",
      title: "Homepage Events Showcase",
      type: "array",
      description:
        "Optional curated list of events for the homepage showcase. When empty, published events appear automatically.",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "event" }],
        }),
      ],
    }),
    defineField({
      name: "pastorWelcome",
      title: "Pastor's Welcome",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
        }),
        defineField({
          name: "body",
          title: "Message",
          type: "text",
          rows: 6,
        }),
        defineField({
          name: "image",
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
      ],
    }),
    defineField({
      name: "featurePanels",
      title: "Three Feature Panels",
      type: "array",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "featurePanel",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              title: "Link URL (Optional)",
              type: "string",
            }),
            defineField({
              name: "image",
              title: "Image (Optional)",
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
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "closingCta",
      title: "Closing Call to Action",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
        }),
        defineField({
          name: "body",
          title: "Body",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "primaryCtaLabel",
          title: "Primary Action Label",
          type: "string",
        }),
        defineField({
          name: "primaryCtaHref",
          title: "Primary Action Link",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "missionOverview",
      title: "Mission & Vision Overview",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
        }),
        defineField({
          name: "summary",
          title: "Summary",
          type: "text",
          rows: 4,
        }),
        defineField({
          name: "pillars",
          title: "Key Pillars",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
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
        title: "Homepage Content",
      };
    },
  },
});
