import type { SanityImageSource } from "@sanity/image-url";

import { sanityFetch } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  HOME_PAGE_QUERY,
  MINISTRIES_QUERY,
  SITE_SETTINGS_QUERY,
} from "@/sanity/lib/queries";

export interface ImageAsset {
  url: string;
  alt: string;
}

export interface HeroSlideData {
  id: string;
  eyebrow?: string;
  headline: string;
  subheadline: string;
  image: ImageAsset;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
}

export interface MinistryCardData {
  id: string;
  title: string;
  summary?: string;
  image: ImageAsset;
}

export interface FeaturePanelData {
  id: string;
  title: string;
  description: string;
  href?: string;
  image?: ImageAsset;
}

export interface ResolvedSiteSettings {
  churchName: string;
  shortName: string;
  logo: ImageAsset;
  footerBlurb: string;
  addresses: string[];
  email: string;
  givingUrl?: string;
  socialLinks: Array<{ platform: string; url: string }>;
}

export interface ResolvedHomePage {
  heroSlides: HeroSlideData[];
  welcome: {
    heading: string;
    body: string;
    image: ImageAsset;
  };
  ministries: MinistryCardData[];
  pastorWelcome: {
    heading: string;
    body: string;
    image: ImageAsset;
  };
  featurePanels: FeaturePanelData[];
  closingCta: {
    heading: string;
    body: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
  };
  seoTitle: string;
  seoDescription: string;
}

export interface SanityImageField {
  asset?: { _ref?: string; _id?: string; url?: string };
  alt?: string;
}

export interface SanityPortableTextBlock {
  _type?: string;
  children?: Array<{ text?: string }>;
}

interface RawSiteSettings {
  churchName?: string;
  shortName?: string;
  logo?: SanityImageField;
  footerBlurb?: string;
  address?: string;
  addresses?: string[];
  email?: string;
  givingUrl?: string;
  socialLinks?: Array<{ platform?: string; url?: string }>;
  seoDescription?: string;
}

interface RawMinistry {
  _id?: string;
  slug?: string;
  title?: string;
  summary?: string;
  featuredImage?: SanityImageField;
}

interface RawHomePage {
  heroSlides?: Array<{
    _key?: string;
    eyebrow?: string;
    headline?: string;
    subheadline?: string;
    image?: SanityImageField;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
  }>;
  welcomeSection?: {
    heading?: string;
    body?: SanityPortableTextBlock[];
    image?: SanityImageField;
  };
  featuredMinistries?: RawMinistry[];
  pastorWelcome?: {
    heading?: string;
    body?: string;
    image?: SanityImageField;
  };
  featurePanels?: Array<{
    _key?: string;
    title?: string;
    description?: string;
    href?: string;
    image?: SanityImageField;
  }>;
  closingCta?: {
    heading?: string;
    body?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
  };
  seoTitle?: string;
  seoDescription?: string;
}

export function resolveSanityImage(
  image: SanityImageField | undefined,
  width: number,
): ImageAsset | null {
  if (!image?.asset) {
    return null;
  }
  const built = urlForImage(image as SanityImageSource)?.width(width).quality(85).url();
  if (!built) {
    return null;
  }
  return {
    url: built,
    alt: image.alt ?? "",
  };
}

export function blocksToParagraphs(
  blocks: SanityPortableTextBlock[] | undefined,
): string[] {
  if (!blocks || blocks.length === 0) {
    return [];
  }
  return blocks
    .filter((b) => b._type === "block" && Array.isArray(b.children))
    .map((b) => (b.children?.map((c) => c.text ?? "").join("") ?? "").trim())
    .filter(Boolean);
}

function blocksToPlainText(blocks: SanityPortableTextBlock[] | undefined): string {
  return blocksToParagraphs(blocks).join("\n\n").trim();
}

export const FALLBACK_SITE_SETTINGS: ResolvedSiteSettings = {
  churchName: "Jubilee Covenant Ministries",
  shortName: "JCC Kent",
  logo: {
    url: "https://jcckent.org/wp-content/uploads/2025/03/Logos.png",
    alt: "Jubilee Covenant Ministries",
  },
  footerBlurb:
    "Join us in faith and community. Discover our services, events and resources. Together we grow in love, hope and purpose. Connect with us today.",
  addresses: [
    "827 Central Ave N, Kent WA 98032",
    "835 Central Ave N, Kent WA 98032",
  ],
  email: "info@jcckent.org",
  socialLinks: [],
};

const HERO_SLIDE_SOURCES: Array<{ url: string; alt: string }> = [
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/Main-BG.jpg",
    alt: "Congregation worshipping together at Jubilee Covenant Ministries",
  },
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/JCC-1.jpg",
    alt: "Sunday worship gathering at Jubilee Covenant Ministries",
  },
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/JCC-2.jpg",
    alt: "Praise and worship at Jubilee Covenant Ministries",
  },
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/JCC-3.jpg",
    alt: "Church family gathered in worship at Jubilee Covenant Ministries",
  },
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/JCC-4.jpg",
    alt: "Worship and fellowship at Jubilee Covenant Ministries",
  },
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/JCC-5.jpg",
    alt: "Community worship at Jubilee Covenant Ministries",
  },
  {
    url: "https://jcckent.org/wp-content/uploads/2025/05/JCC-6.jpg",
    alt: "Jubilee Covenant Ministries congregation in Kent, Washington",
  },
];

export const FALLBACK_HOME_PAGE: ResolvedHomePage = {
  heroSlides: HERO_SLIDE_SOURCES.map((image, index) => ({
    id: `hero-slide-${index + 1}`,
    eyebrow: "Jubilee Covenant Ministries",
    headline: "Worship With Us",
    subheadline: "Join us every Sunday",
    image,
    primaryCtaLabel: "Plan Your Visit",
    primaryCtaHref: "/contact",
  })),
  welcome: {
    heading: "Welcome to Jubilee Covenant Ministries!",
    body: "Welcome to Jubilee Covenant Ministries, where our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All.’",
    image: {
      url: "https://jcckent.org/wp-content/uploads/2025/03/Picture-34.jpg",
      alt: "Community fellowship at Jubilee Covenant Ministries",
    },
  },
  ministries: [
    {
      id: "womens-ministry",
      title: "Women’s Ministry",
      summary:
        "Step into a world of empowerment and inspiration with the Women of Virtue ministry, where wisdom and strength flourish, inspired by the remarkable biblical figure Deborah. Our mission is to uplift women, encouraging them to embrace their God-given potential by proclaiming His Word and living as doers of His will. Join us for regular gatherings filled with fellowship, enriching Bible studies, and transformative workshops that promote spiritual growth, mentorship, and community service.",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2024/09/Women.jpg",
        alt: "Women’s Ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "jcc-kidz-church",
      title: "JCC Kidz Church",
      summary:
        "At JCC, we wholeheartedly believe that children are a precious gift from the Lord, and our Children’s Ministry is passionately dedicated to nurturing their spiritual growth in a safe and welcoming environment. Here, kids can embark on a journey of faith through engaging, age-appropriate lessons and exciting activities. With captivating storytelling, interactive crafts, and fun games, we teach Biblical principles that encourage children to build a personal relationship with God.",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2024/06/children-1.jpg",
        alt: "JCC Kidz Church at Jubilee Covenant Ministries",
      },
    },
    {
      id: "jcc-teens-ministry",
      title: "JCC Teens Ministry",
      summary:
        "Welcome to Generation Restored, JCC’s Youth Ministry, where we are committed to guiding youth and young adults on their faith journeys in an ever-changing world. Our engaging events, volunteer opportunities, and career development workshops empower young people to grow spiritually, socially, and personally. We provide a safe space for youth to connect with peers, share the gospel through exciting activities, and exchange inspiring ideas. Join us in equipping the next generation to become leaders in their communities and passionate advocates for Christ!",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2024/06/Youth.jpg",
        alt: "JCC Teens Ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "intercessory-ministry",
      title: "Intercessory Ministry",
      summary:
        "Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing. Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey.",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2024/06/Prayers.jpg",
        alt: "Intercessory Ministry praying at Jubilee Covenant Ministries",
      },
    },
    {
      id: "praise-worship-ministry",
      title: "Praise & Worship Ministry",
      summary:
        "Experience the heartbeat of our congregation through the Praise & Worship Ministry at JCC! Our talented musicians and vocalists lead vibrant worship experiences that draw you closer to God. We prioritize joyous praise and heartfelt worship, recognizing it as a vital expression of our faith. With a diverse repertoire of songs, we aim to create an atmosphere where individuals can encounter God’s love and grace, deepening their spiritual connection. Join us as we lift our voices in worship and usher in the presence of the Holy Spirit!",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2024/06/Worship.jpg",
        alt: "Praise & Worship Ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "mens-ministry",
      title: "Men’s Ministry",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2025/04/Men-1170x460_c.jpg",
        alt: "Men’s Ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "outreach-ministry",
      title: "Outreach Ministry",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2025/04/Outreach-1170x460_c.jpg",
        alt: "Outreach Ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "hospitality",
      title: "Hospitality",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2025/04/Hosp-1170x460_c.jpg",
        alt: "Hospitality ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "church-keepers",
      title: "Church Keepers",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2025/04/Church-Keepers-1170x460_c.jpg",
        alt: "Church Keepers ministry at Jubilee Covenant Ministries",
      },
    },
    {
      id: "couples-ministry",
      title: "Couples Ministry",
      image: {
        url: "https://jcckent.org/wp-content/uploads/2025/04/Couples-1170x460_c.jpg",
        alt: "Couples Ministry at Jubilee Covenant Ministries",
      },
    },
  ],
  pastorWelcome: {
    heading: "Pastor Steve's Desk",
    body: "We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries. Whether you’re seeking spiritual growth, meaningful relationships, or a place to belong, look no further—you are home. Come and be a part of our journey as we seek to love God and people together.. Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!? You’re Welcome!",
    image: {
      url: "https://jcckent.org/wp-content/uploads/2025/03/Picture-2.jpg",
      alt: "Pastor Steve Ndegwa, Lead Pastor of Jubilee Covenant Ministries",
    },
  },
  featurePanels: [
    {
      id: "get-involved",
      title: "Get Involved",
      description:
        "To foster connection and growth, we host exciting home fellowships at various locations every week.",
      href: "/get-involved",
    },
    {
      id: "vision",
      title: "Vision",
      description:
        "Our vision is rooted in the Great Commission “Go therefore and make disciples of all nations.",
      href: "/about#vision",
    },
    {
      id: "statement-of-faith",
      title: "Statement of Faith",
      description:
        "We believe in one living and true God, eternally existing in three persons: God the Father, the Son & the Holy Spirit.",
      href: "/about#statement-of-faith",
    },
  ],
  closingCta: {
    heading: "At Jubilee Covenant Ministries, you’re not just a guest; you’re family!",
    body: "Join us in faith and community. Discover our services, events and resources. Together we grow in love, hope and purpose. Connect with us today.",
    primaryCtaLabel: "Connect With Us",
    primaryCtaHref: "mailto:info@jcckent.org",
  },
  seoTitle: "Jubilee Covenant Ministries — Kent, WA",
  seoDescription:
    "Welcome to Jubilee Covenant Ministries in Kent, Washington. We love God, and we love people. Join us every Sunday.",
};

export async function getSiteSettings(): Promise<ResolvedSiteSettings> {
  const raw = await sanityFetch<RawSiteSettings>({
    query: SITE_SETTINGS_QUERY,
    tags: ["siteSettings"],
  });

  if (!raw) {
    return FALLBACK_SITE_SETTINGS;
  }

  const resolvedLogo = resolveSanityImage(raw.logo, 480);
  const filteredAddresses = (raw.addresses ?? [])
    .map((addr) => addr.trim())
    .filter(Boolean);
  const addresses =
    filteredAddresses.length > 0
      ? filteredAddresses
      : raw.address?.trim()
        ? [raw.address.trim()]
        : FALLBACK_SITE_SETTINGS.addresses;

  const socialLinks = (raw.socialLinks ?? [])
    .filter((s): s is { platform: string; url: string } =>
      Boolean(s.platform && s.url && /^https?:\/\//.test(s.url)),
    );

  return {
    churchName: raw.churchName || FALLBACK_SITE_SETTINGS.churchName,
    shortName: raw.shortName || FALLBACK_SITE_SETTINGS.shortName,
    logo: resolvedLogo || FALLBACK_SITE_SETTINGS.logo,
    footerBlurb: raw.footerBlurb || FALLBACK_SITE_SETTINGS.footerBlurb,
    addresses,
    email: raw.email || FALLBACK_SITE_SETTINGS.email,
    givingUrl: raw.givingUrl || undefined,
    socialLinks,
  };
}

export async function getHomePageData(): Promise<ResolvedHomePage> {
  const [rawHome, rawMinistries] = await Promise.all([
    sanityFetch<RawHomePage>({
      query: HOME_PAGE_QUERY,
      tags: ["homePage"],
    }),
    sanityFetch<RawMinistry[]>({
      query: MINISTRIES_QUERY,
      tags: ["ministry"],
    }),
  ]);

  if (!rawHome && (!rawMinistries || rawMinistries.length === 0)) {
    return FALLBACK_HOME_PAGE;
  }

  const sanitySlides: HeroSlideData[] = (rawHome?.heroSlides ?? [])
    .map((slide, idx) => {
      const fallbackSlide =
        FALLBACK_HOME_PAGE.heroSlides[idx] ?? FALLBACK_HOME_PAGE.heroSlides[0];
      const image = resolveSanityImage(slide.image, 1920) ?? fallbackSlide?.image;
      const headline = slide.headline?.trim() || fallbackSlide?.headline;
      if (
        !image ||
        !headline ||
        (!slide.headline && !slide.subheadline && !slide.image?.asset)
      ) {
        return null;
      }
      return {
        id: slide._key || `sanity-slide-${idx}`,
        eyebrow: slide.eyebrow ?? fallbackSlide?.eyebrow,
        headline,
        subheadline: slide.subheadline ?? fallbackSlide?.subheadline ?? "",
        image,
        primaryCtaLabel: slide.primaryCtaLabel ?? fallbackSlide?.primaryCtaLabel,
        primaryCtaHref: slide.primaryCtaHref ?? fallbackSlide?.primaryCtaHref,
      };
    })
    .filter((s): s is NonNullable<typeof s> => s !== null);

  const welcomeBody = blocksToPlainText(rawHome?.welcomeSection?.body);
  const welcomeImage = resolveSanityImage(rawHome?.welcomeSection?.image, 1200);

  const ministrySource =
    rawHome?.featuredMinistries && rawHome.featuredMinistries.length > 0
      ? rawHome.featuredMinistries
      : rawMinistries ?? [];

  const sanityMinistries: MinistryCardData[] = ministrySource
    .map((m, idx) => {
      const fallbackMinistry = FALLBACK_HOME_PAGE.ministries.find(
        (item) =>
          (m.slug && item.id === m.slug) ||
          (m._id && item.id === m._id.replace(/^ministry-/, "")),
      );
      const image =
        resolveSanityImage(m.featuredImage, 960) ?? fallbackMinistry?.image;
      if (!m.title || !image) {
        return null;
      }
      return {
        id: m.slug || m._id || `sanity-ministry-${idx}`,
        title: m.title,
        summary: m.summary || fallbackMinistry?.summary || undefined,
        image,
      };
    })
    .filter((m): m is NonNullable<typeof m> => m !== null);

  const pastorImage = resolveSanityImage(rawHome?.pastorWelcome?.image, 1000);

  const sanityPanels: FeaturePanelData[] = (rawHome?.featurePanels ?? [])
    .map((p, idx) => {
      const fallbackPanel = FALLBACK_HOME_PAGE.featurePanels[idx];
      const title = p.title?.trim() || fallbackPanel?.title;
      const description = p.description?.trim() || fallbackPanel?.description;
      if (!title || !description || (!p.title && !p.description)) {
        return null;
      }
      const image = resolveSanityImage(p.image, 960);
      return {
        id: p._key || fallbackPanel?.id || `feature-panel-${idx}`,
        title,
        description,
        href: p.href || fallbackPanel?.href || undefined,
        ...(image ? { image } : {}),
      };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  return {
    heroSlides:
      sanitySlides.length > 0 ? sanitySlides : FALLBACK_HOME_PAGE.heroSlides,
    welcome: {
      heading:
        rawHome?.welcomeSection?.heading || FALLBACK_HOME_PAGE.welcome.heading,
      body: welcomeBody || FALLBACK_HOME_PAGE.welcome.body,
      image: welcomeImage || FALLBACK_HOME_PAGE.welcome.image,
    },
    ministries:
      sanityMinistries.length > 0
        ? sanityMinistries
        : FALLBACK_HOME_PAGE.ministries,
    pastorWelcome: {
      heading:
        rawHome?.pastorWelcome?.heading ||
        FALLBACK_HOME_PAGE.pastorWelcome.heading,
      body:
        rawHome?.pastorWelcome?.body || FALLBACK_HOME_PAGE.pastorWelcome.body,
      image: pastorImage || FALLBACK_HOME_PAGE.pastorWelcome.image,
    },
    featurePanels:
      sanityPanels.length > 0
        ? sanityPanels
        : FALLBACK_HOME_PAGE.featurePanels,
    closingCta: {
      heading:
        rawHome?.closingCta?.heading || FALLBACK_HOME_PAGE.closingCta.heading,
      body: rawHome?.closingCta?.body || FALLBACK_HOME_PAGE.closingCta.body,
      primaryCtaLabel:
        rawHome?.closingCta?.primaryCtaLabel ||
        FALLBACK_HOME_PAGE.closingCta.primaryCtaLabel,
      primaryCtaHref:
        rawHome?.closingCta?.primaryCtaHref ||
        FALLBACK_HOME_PAGE.closingCta.primaryCtaHref,
    },
    seoTitle: rawHome?.seoTitle || FALLBACK_HOME_PAGE.seoTitle,
    seoDescription:
      rawHome?.seoDescription || FALLBACK_HOME_PAGE.seoDescription,
  };
}
