import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    churchName,
    shortName,
    tagline,
    logo,
    serviceTimes,
    address,
    addresses,
    phone,
    email,
    givingUrl,
    socialLinks,
    seoDescription
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
    heroSlides,
    welcomeSection,
    "featuredMinistries": featuredMinistries[]->{
      _id,
      title,
      "slug": slug.current,
      subtitle,
      leaders,
      summary,
      featuredImage
    },
    pastorWelcome,
    featurePanels,
    closingCta,
    missionOverview,
    seoTitle,
    seoDescription
  }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0]{
    introHeading,
    introBody,
    introImage,
    missionHeading,
    missionBody,
    visionHeading,
    visionIntro,
    visionPillars,
    statementOfFaithSummary,
    beliefsHeading,
    beliefsIntro,
    beliefs,
    pastorHeading,
    pastorBio,
    pastorImage,
    seoTitle,
    seoDescription
  }
`);

export const MINISTRIES_QUERY = defineQuery(`
  *[_type == "ministry"] | order(displayOrder asc, title asc){
    _id,
    title,
    "slug": slug.current,
    subtitle,
    leaders,
    summary,
    description,
    meetingSchedule,
    featuredImage
  }
`);

export const MINISTRY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "ministry" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    subtitle,
    leaders,
    summary,
    description,
    meetingSchedule,
    featuredImage
  }
`);

export const UPCOMING_EVENTS_QUERY = defineQuery(`
  *[_type == "event" && startDate >= now()] | order(startDate asc){
    _id,
    title,
    "slug": slug.current,
    startDate,
    endDate,
    location,
    summary,
    registrationUrl,
    featuredImage,
    isFeatured
  }
`);

export const SERMONS_QUERY = defineQuery(`
  *[_type == "sermon"] | order(date desc){
    _id,
    title,
    "slug": slug.current,
    date,
    speaker,
    series,
    scriptureReference,
    videoUrl,
    audioUrl,
    summary,
    thumbnail
  }
`);

export const ACTIVE_ANNOUNCEMENTS_QUERY = defineQuery(`
  *[_type == "announcement" && (!defined(expiresAt) || expiresAt >= now())]
    | order(isPinned desc, publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    expiresAt,
    summary,
    ctaLabel,
    ctaUrl,
    isPinned
  }
`);
