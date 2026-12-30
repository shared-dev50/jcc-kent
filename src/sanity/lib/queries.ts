import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    churchName,
    shortName,
    tagline,
    logo,
    footerBlurb,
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
    "featuredEvents": featuredEvents[]->{
      _id,
      title,
      "slug": slug.current,
      startDate,
      endDate,
      location,
      summary,
      description,
      externalUrl,
      registrationUrl,
      featuredImage,
      isFeatured,
      isVisible,
      displayOrder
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
    heroEyebrow,
    introHeading,
    heroImage,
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
    pastorSecondaryImage,
    pastorThirdImage,
    getInvolvedSection,
    seoTitle,
    seoDescription
  }
`);

export const MINISTRIES_QUERY = defineQuery(`
  *[_type == "ministry" && (!defined(isVisible) || isVisible == true)]
    | order(displayOrder asc, title asc){
    _id,
    title,
    "slug": slug.current,
    subtitle,
    leaders,
    summary,
    description,
    values,
    footerNote,
    meetingSchedule,
    featuredImage,
    secondaryImage
  }
`);

export const MINISTRY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "ministry" && slug.current == $slug && (!defined(isVisible) || isVisible == true)][0]{
    _id,
    title,
    "slug": slug.current,
    subtitle,
    leaders,
    summary,
    description,
    values,
    footerNote,
    meetingSchedule,
    featuredImage,
    secondaryImage
  }
`);

export const HOME_EVENTS_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
    "featuredEvents": featuredEvents[]->{
      _id,
      title,
      "slug": slug.current,
      startDate,
      endDate,
      location,
      summary,
      description,
      externalUrl,
      registrationUrl,
      featuredImage,
      isFeatured,
      isVisible,
      displayOrder
    }
  }
`);

export const EVENTS_CATALOG_QUERY = defineQuery(`
  {
    "totalCount": count(*[_type == "event"]),
    "events": *[_type == "event" && (!defined(isVisible) || isVisible == true)]
      | order(displayOrder asc, title asc){
      _id,
      title,
      "slug": slug.current,
      startDate,
      endDate,
      location,
      summary,
      description,
      externalUrl,
      registrationUrl,
      featuredImage,
      isFeatured,
      isVisible,
      displayOrder
    }
  }
`);

export const ALL_EVENTS_QUERY = defineQuery(`
  *[_type == "event" && (!defined(isVisible) || isVisible == true)]
    | order(displayOrder asc, title asc){
    _id,
    title,
    "slug": slug.current,
    startDate,
    endDate,
    location,
    summary,
    description,
    externalUrl,
    registrationUrl,
    featuredImage,
    isFeatured,
    isVisible,
    displayOrder
  }
`);

export const UPCOMING_EVENTS_QUERY = defineQuery(`
  *[_type == "event" && startDate >= now() && (!defined(isVisible) || isVisible == true)]
    | order(startDate asc){
    _id,
    title,
    "slug": slug.current,
    startDate,
    endDate,
    location,
    summary,
    description,
    externalUrl,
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
