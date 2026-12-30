import {
  blocksToParagraphs,
  FALLBACK_HOME_PAGE,
  resolveSanityImage,
  type ImageAsset,
  type SanityImageField,
  type SanityPortableTextBlock,
} from "@/lib/homepage-data";
import { sanityFetch } from "@/sanity/lib/client";
import {
  ABOUT_PAGE_QUERY,
  EVENTS_CATALOG_QUERY,
  HOME_EVENTS_QUERY,
  MINISTRIES_QUERY,
  MINISTRY_BY_SLUG_QUERY,
  SERMONS_QUERY,
  UPCOMING_EVENTS_QUERY,
} from "@/sanity/lib/queries";

export interface ResolvedAboutPage {
  heroEyebrow: string;
  introHeading: string;
  heroImage: ImageAsset;
  introParagraphs: string[];
  introImage: ImageAsset;
  missionHeading: string;
  missionParagraphs: string[];
  visionHeading: string;
  visionIntro: string;
  visionPillars: string[];
  statementOfFaithSummary: string;
  beliefsHeading: string;
  beliefsIntro: string;
  beliefs: string[];
  pastorHeading: string;
  pastorParagraphs: string[];
  pastorImage: ImageAsset;
  pastorSecondaryImage: ImageAsset;
  pastorThirdImage: ImageAsset;
  getInvolvedSection: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaUrl: string;
    backgroundImage: ImageAsset;
  };
  seoTitle: string;
  seoDescription: string;
}

export interface ResolvedMinistry {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  leaders?: string;
  summary?: string;
  paragraphs: string[];
  values?: Array<{ label: string; text: string }>;
  footerNote?: string;
  meetingSchedule?: string;
  image: ImageAsset;
  secondaryImage?: ImageAsset;
  hasDetailPage: boolean;
}

export interface ResolvedEvent {
  id: string;
  slug: string;
  title: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  summary?: string;
  details?: string[];
  registrationUrl?: string;
  externalUrl?: string;
  isFeatured?: boolean;
  imagePosition?: string;
  image?: ImageAsset;
}

export interface ResolvedSermon {
  id: string;
  slug: string;
  title: string;
  date: string;
  speaker?: string;
  series?: string;
  scriptureReference?: string;
  videoUrl?: string;
  audioUrl?: string;
  summary?: string;
  thumbnail?: ImageAsset;
}

interface RawAboutPage {
  heroEyebrow?: string;
  introHeading?: string;
  heroImage?: SanityImageField;
  introBody?: SanityPortableTextBlock[];
  introImage?: SanityImageField;
  missionHeading?: string;
  missionBody?: SanityPortableTextBlock[];
  visionHeading?: string;
  visionIntro?: string;
  visionPillars?: string[];
  statementOfFaithSummary?: string;
  beliefsHeading?: string;
  beliefsIntro?: string;
  beliefs?: string[];
  pastorHeading?: string;
  pastorBio?: SanityPortableTextBlock[];
  pastorImage?: SanityImageField;
  pastorSecondaryImage?: SanityImageField;
  pastorThirdImage?: SanityImageField;
  getInvolvedSection?: {
    heading?: string;
    description?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    backgroundImage?: SanityImageField;
  };
  seoTitle?: string;
  seoDescription?: string;
}

interface RawMinistryFull {
  _id?: string;
  title?: string;
  slug?: string;
  subtitle?: string;
  leaders?: string;
  summary?: string;
  description?: SanityPortableTextBlock[];
  values?: Array<{ _key?: string; label?: string; text?: string }>;
  footerNote?: string;
  meetingSchedule?: string;
  featuredImage?: SanityImageField;
  secondaryImage?: SanityImageField;
}

interface RawEvent {
  _id?: string;
  slug?: string;
  title?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  summary?: string;
  description?: SanityPortableTextBlock[];
  externalUrl?: string;
  registrationUrl?: string;
  isFeatured?: boolean;
  isVisible?: boolean;
  featuredImage?: SanityImageField;
}

interface RawEventsCatalog {
  totalCount?: number;
  events?: RawEvent[];
}

interface RawHomeEventsResult {
  featuredEvents?: Array<RawEvent | null>;
}

interface RawSermon {
  _id?: string;
  slug?: string;
  title?: string;
  date?: string;
  speaker?: string;
  series?: string;
  scriptureReference?: string;
  videoUrl?: string;
  audioUrl?: string;
  summary?: string;
  thumbnail?: SanityImageField;
}

export const FALLBACK_ABOUT_PAGE: ResolvedAboutPage = {
  heroEyebrow: "Who We Are",
  introHeading: "Jubilee Covenant Ministries",
  heroImage: {
    url: "/images/hero/hero-church-family-3.jpg",
    alt: "Congregation gathered in worship at Jubilee Covenant Ministries",
  },
  introParagraphs: [
    "Welcome to Jubilee Covenant Ministries, where our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All.’ Our community is filled with warm, expressive individuals who believe in the transformative power of God’s Word, exuberant worship, and the strength of authentic connections.",
    "As a non-denominational family of believers, we come together from various backgrounds and nationalities, united by our profound mission: to love God and share the life-changing good news of His salvation with everyone. We warmly invite you to embark on this exciting journey of faith with us, where you’ll find unwavering support, heartfelt encouragement, and opportunities to make a meaningful difference in the lives of others.",
    "Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!",
  ],
  introImage: {
    url: "/images/community/welcome-fellowship.jpg",
    alt: "Community fellowship at Jubilee Covenant Ministries",
  },
  missionHeading: "Mission Statement",
  missionParagraphs: [
    "At Jubilee Covenant Ministries, our guiding principle is encapsulated in the words: “WE LOVE GOD & WE LOVE PEOPLE” Inspired by the Great Commandment, we strive to love the Lord with all our heart, soul, and mind, and to love our neighbors as ourselves. This commitment drives us to fulfill God’s purposes through worship, fellowship, ministry, evangelism, and discipleship.",
    "We are dedicated to bringing people into our church family through heartfelt fellowship, building them up through discipleship, and training them to serve God with their unique gifts and talents. Together, we are doers of the Word, not just hearers.",
  ],
  visionHeading: "Vision",
  visionIntro:
    "Our vision is rooted in the Great Commission “Go therefore and make disciples of all nations. As we carry out these functions, we express our love for God and for one another. ” We are driven by this call to action:",
  visionPillars: [
    "Evangelism: We exist to REACH people with the love of God.",
    "Fellowship: We exist to CONNECT people with loving relationships.",
    "Discipleship: We exist to help people GROW in their faith.",
    "Ministry: We exist to challenge people to DISCOVER their gifts.",
    "Worship: We exist to help people GLORIFY God with their lives.",
  ],
  statementOfFaithSummary:
    "We believe in one living and true God, eternally existing in three persons: God the Father, God the Son, and God the Holy Spirit. These three are coequal and are one God.",
  beliefsHeading: "What We Believe",
  beliefsIntro: "Our beliefs are the foundation of our faith and community:",
  beliefs: [
    "We believe that the 66 books of the Old and New Testaments combined constitute the Holy Bible. We believe in the Bible as God’s only inspired, inerrant and authoritative revelation of Himself to man in written form. It is accurate, authoritative and applicable to our everyday lives and the supreme source of truth for Christian beliefs and living. (Psalm 19:7; II Timothy 3:16-17)",
    "We believe in the deity of the Lord Jesus Christ (John 1:1), His virgin birth (Matthew 1:18) , His sinless life (II Corinthians 5:21) , His miracles (Acts 10:38), His death on the cross as the perfect sacrifice for the sins of all men (I John 2:2) , His bodily resurrection from the dead (Luke 24:39) , His ascension to Heaven at the right hand of God as our Intercessor (Hebrews 4:14), His personal return to escort believers into heaven and eternal life (I Thessalonians 4:16-18), and finally to establish the kingdom of God upon the earth (Revelation 20:6).",
    "We believe that mankind was created in God’s image (Genesis 1:27), but because of Adam’s fall to sin, man is born with a corrupt nature that separates him from God. We believe that all have sinned and fallen short of the mark of God’s glory and therefore need salvation (Romans 3:23).",
    "We believe that man can only be saved by the new birth that comes from faith in Jesus Christ. This is the only means of receiving eternal life. This is a gift from God and cannot be earned. Eternal life begins the moment one receives Jesus Christ into his life as Savior. (Romans 10:9-10; Ephesians 2:8-9)",
    "We believe in the process of spiritual development (sanctification) in a believer’s life by the Holy Spirit. This work is both instantaneous and progressive. It begins the moment a person is saved and continues throughout life. This progression involves daily dying to sin and living righteously (Romans 6:1-23) , finds expression in a holy life (Hebrews 12:24) , and will find its culmination at the return of Christ (I John 3:2) . Holiness is God’s standard of living for His people.",
    "We believe in the baptism of the Holy Spirit as an endowment of power for all believers (Acts 2:4, 38-39; 10:44-46; 19:1-6; Ephesians 5:18). This baptism results in a deeper expression of spiritual fruit (Galatians 5:22-23) , a greater growth in Christ-likeness (II Corinthians 3:18) , a genuine manifestation of spiritual gifts including faith, miracles, speaking in other tongues as the Spirit gives the utterance, wisdom, and divine healings (I Corinthians 12:1-11). These gifts are meant to glorify God and to be exercised in love.",
    "We believe that the Lord Jesus Christ has committed two ordinances to the local church: water baptism and the Lord’s Supper. We believe that Christian baptism is the immersion of a believer in water into the name of the triune God.",
    "We believe that baptism signifies and symbolizes Christian life begun. We believe that the Lord’s Supper was instituted by Christ for commemoration of His death and signifies Christian life continued. We believe that these two ordinances should be observed and administered until the return of the Lord Jesus Christ. (Matthew 28:19; Acts 10:47–48; Romans 6:4.)",
    "We believe in the local church, consisting of a company of believers in Jesus Christ who have a credible profession of faith and have associated for worship, work, and fellowship.",
    "We believe that the calling of the church is to be the very presence of Christ in the midst of the world, standing as a testimony of His life and character. We believe that the testimony of Christ’s life is seen most fully in the corporate expression of His life that is the church, and that when God calls people unto life with Himself He necessarily calls them into fellowship with other believers as well. (Ephesians 1:22–23; Ephesians 5:25–27; I Corinthians 12:12–14.)",
    "We believe God is Love and He loves all people. It is His desire to reach out to those who are poor, oppressed, widowed or orphaned, and to heal the brokenhearted. (Psalm 68:5,6; 1 John 4:16)",
    "We believe the church has been given the Great Commission by Jesus Christ to seek and save all who are lost in their sin. We believe “The Church” is the body of Christ and consists of the people who, throughout time, have accepted Jesus Christ as their Lord and Savior regardless of religious denomination.",
    "We believe in the resurrection from the dead: first, the righteous unto eternal life and second, the ungodly unto eternal damnation (John 5:28-29; Revelation 20:4-6;11-15).",
    "We believe in divine healing as been active in the lives of people today through Jesus, who is the Healer. Healing includes physical, mental, emotional and spiritual restoration. (Luke 9:11; Matthew 9:35; Acts 10:38; Matthew 10:1)",
    "We believe as the Bible describes hell is a real place. It is a place of suffering and a place of permanent separation from God for those who die without accepting Christ. God’s desire is that no one be separated from Him for eternity, which is why He sent His Son, Jesus Christ, to earth. (Hebrews 9:27; Revelation 20:12-15; John 3:16-18)",
    "Jesus will return and take all those who have accepted Him as Savior to be with Him for eternity. (Acts 1:11; 1 Thessalonians 4:13-17; Hebrews 9:28)",
  ],
  pastorHeading: "Meet Our Pastor",
  pastorParagraphs: [
    "When the name “Pastor Steve Ndegwa” comes up, a heartfelt sentiment resonates among all who know him: “Pastor loves people.” His warm, inviting smile and genuine concern for everyone he encounters—regardless of age, race, gender, or social status—truly set him apart. With a remarkable ability to connect with individuals from all walks of life, Pastor Steve ensures that no one ever feels overlooked. His attentiveness, whether speaking to the young or the elderly, is felt by all around him. People often remark, “Pastor has a big heart,” and it’s clear that his compassion and care create an environment where everyone feels valued and embraced.",
    "Recognized as a dynamic preacher and a passionate, practical teacher of the Word of God, Pastor Steve’s impactful ministry has made him over the years a sought-after speaker at numerous national and international Christian conventions. His prophetic gifting and profound insights into Scripture captivate audiences, leading to transformative experiences that change lives around the globe. Many have witnessed incredible moves of the Holy Spirit during his ministrations, highlighted by miraculous healings, deliverances, and salvations. Countless individuals have experienced financial breakthroughs and restoration, igniting a renewed commitment to serving God through the biblical principles he passionately imparts.",
    "Pastor Steve is fortunate to share his life and ministry with his wife, Pst. Dr. Shiku Ndegwa, a powerful teacher in her own right and an invaluable source of support. Her messages resonate deeply, presenting God’s Word with clarity and practicality. With a heart for the youth and women, she is dedicated to nurturing young people's faith and helping them realize their God-given potential in their careers. As a fervent intercessor, she is deeply passionate about prayer. Together, Pastor Steve and Pst. Dr. Shiku embody a profound commitment to their ministry and the body of Christ, reflecting their genuine love for people. They are proud parents of three amazing boys who actively serve alongside them.",
    "As the lead pastor and president of Jubilee Covenant Ministries, Pastor Steve holds an impressive array of academic qualifications, including degrees in Biblical Studies, Cross Cultural Studies, and an associate degree in Theological Studies, all acquired in California, along with an associate degree in ministry leadership and executive management from Regent University. His ministry journey began at the tender age of 12, and he has served in various capacities before stepping into his role as senior pastor. With a heart overflowing with compassion and a passion for the Gospel, Pastor Steve Ndegwa continues to make a profound impact in the lives of many, inviting all to experience the boundless love and grace of Christ.",
  ],
  pastorImage: {
    url: "/images/leadership/pastor1.jpeg",
    alt: "Pastor Steve Ndegwa preaching at Jubilee Covenant Ministries",
  },
  pastorSecondaryImage: {
    url: "/images/leadership/pastor2.jpeg",
    alt: "Pastor Steve Ndegwa ministering during worship at Jubilee Covenant Ministries",
  },
  pastorThirdImage: {
    url: "/images/leadership/pastor3.jpeg",
    alt: "Pastor Steve Ndegwa speaking at Jubilee Covenant Ministries",
  },
  getInvolvedSection: {
    heading: "Get Involved",
    description:
      "To foster connection and growth, we host exciting home fellowships at various locations every week from 7 PM to 8:30 PM. Join us in one of the following areas: Kent, Renton, Federal Way, Fife-Tacoma, Auburn, Puyallup A & B Areas and Snohomish",
    ctaLabel: "GET INVOLVED TODAY",
    ctaUrl: "https://jcckent.org/get-involved/",
    backgroundImage: {
      url: "/images/community/get-involved.jpg",
      alt: "Home fellowship community at Jubilee Covenant Ministries",
    },
  },
  seoTitle: "About Us",
  seoDescription:
    "Learn about Jubilee Covenant Ministries in Kent, Washington — our mission, vision, beliefs, and pastoral leadership.",
};

interface VerifiedMinistryExtras {
  subtitle?: string;
  leaders?: string;
  paragraphs: string[];
  values?: Array<{ label: string; text: string }>;
  footerNote?: string;
  secondaryImage?: ImageAsset;
}

const VERIFIED_MINISTRY_DETAILS: Record<string, VerifiedMinistryExtras> = {
  "womens-ministry": {
    subtitle: "Women's Ministry - Women of Virtue",
    paragraphs: [
      "Step into a world of empowerment and inspiration with the Women of Virtue ministry, where wisdom and strength flourish, inspired by the remarkable biblical figure Deborah. Our mission is to uplift women, encouraging them to embrace their God-given potential by proclaiming His Word and living as doers of His will. Join us for regular gatherings filled with fellowship, enriching Bible studies, and transformative workshops that promote spiritual growth, mentorship, and community service.",
      "Through our outreach programs, we nurture and support one another on our faith journeys, creating a vibrant environment where women can thrive both spiritually and personally. Come be part of a sisterhood that celebrates and cultivates the beauty of faith!",
    ],
  },
  "jcc-kidz-church": {
    leaders: "Lead ; Min Joe",
    paragraphs: [
      "At JCC, we wholeheartedly believe that children are a precious gift from the Lord, and our Children’s Ministry is passionately dedicated to nurturing their spiritual growth in a safe and welcoming environment. Here, kids can embark on a journey of faith through engaging, age-appropriate lessons and exciting activities. With captivating storytelling, interactive crafts, and fun games, we teach Biblical principles that encourage children to build a personal relationship with God.",
      "Our enthusiastic volunteers are committed to sharing the love of Christ and instilling lifelong values in each child. We invite you to bring your little ones to a place where they can learn, grow, and experience the joy of faith! By partnering with parents, we help children discover their passion for God in an exciting and nurturing learning environment filled with interactive lessons based on biblical truth, praise, worship, games, activities, and small groups.",
      "We believe that two influences in your child’s life are better than one. While we spend approximately 40 hours a year with your child in our Children’s Ministry, you have about 3,000 hours a year with them at home. Together, the Church and the family can truly demonstrate the heart of Christ.",
      "We welcome You and your child at JCC Kidz Ministry, where faith comes alive and every child is valued!",
    ],
    values: [
      {
        label: "Safe",
        text: "Your child’s safety is our top priority, ensuring a secure environment for exploration and growth.",
      },
      {
        label: "Fun",
        text: "Getting to know God should be an exciting adventure! We make learning about Jesus enjoyable, so children look forward to coming back each week.",
      },
      {
        label: "Friends",
        text: "Building friendships with peers who share the same beliefs is an incredible experience, fostering a sense of community and belonging.",
      },
    ],
    footerNote: "Our Main Events: Easter Kidz Fest and Summer Vbs / Talent Show.",
    secondaryImage: {
      url: "/images/ministries/jcc-kidz-activity.jpg",
      alt: "Children participating in JCC Kidz Church",
    },
  },
  "jcc-teens-ministry": {
    subtitle: "Generation Restored",
    leaders: "Led by Min Benny and Joy",
    paragraphs: [
      "Welcome to Generation Restored, JCC’s Youth Ministry, where we are committed to guiding youth and young adults on their faith journeys in an ever-changing world. Our engaging events, volunteer opportunities, and career development workshops empower young people to grow spiritually, socially, and personally. We provide a safe space for youth to connect with peers, share the gospel through exciting activities, and exchange inspiring ideas. Join us in equipping the next generation to become leaders in their communities and passionate advocates for Christ!",
      "Each of these ministries and many others reflects our unwavering dedication to discipleship, community, and the transformative power of God’s love. We invite you to join us, connect with others, and discover the incredible journey of faith that awaits you at JCC!",
    ],
  },
  "intercessory-ministry": {
    leaders: "Lead: Pastor Njoroge",
    paragraphs: [
      "Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing. Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey. Together, we foster a vibrant culture of prayer that strengthens our community and impacts lives profoundly.",
    ],
  },
  "praise-worship-ministry": {
    leaders: "LED by Pastor David Keen",
    paragraphs: [
      "Experience the heartbeat of our congregation through the Praise & Worship Ministry at JCC! Our talented musicians and vocalists lead vibrant worship experiences that draw you closer to God.",
      "We prioritize joyous praise and heartfelt worship, recognizing it as a vital expression of our faith. With a diverse repertoire of songs, we aim to create an atmosphere where individuals can encounter God’s love and grace, deepening their spiritual connection. Join us as we lift our voices in worship and usher in the presence of the Holy Spirit!",
    ],
  },
};

export const FALLBACK_MINISTRIES: ResolvedMinistry[] =
  FALLBACK_HOME_PAGE.ministries.map((item) => {
    const details = VERIFIED_MINISTRY_DETAILS[item.id];
    return {
      id: item.id,
      slug: item.id,
      title: item.title,
      subtitle: details?.subtitle,
      leaders: details?.leaders,
      summary: item.summary,
      paragraphs: details?.paragraphs ?? [],
      values: details?.values,
      footerNote: details?.footerNote,
      image: item.image,
      secondaryImage: details?.secondaryImage,
      hasDetailPage: Boolean(details && details.paragraphs.length > 0),
    };
  });

export const VERIFIED_GET_INVOLVED = {
  intro:
    "We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries. Whether you're seeking spiritual growth, meaningful relationships, or a place to belong, look no further—you are home. Come and be a part of our journey as we seek to love God and people together!",
  homeFellowshipsText:
    "To foster connection and growth, we host exciting home fellowships at various locations every week from 7 PM to 8:30 PM. Join us in one of the following areas: Kent, Renton, Federal Way, Fife-Tacoma, Auburn, Puyallup A & B Areas and Snohomish",
  homeFellowshipAreas: [
    "Kent",
    "Renton",
    "Federal Way",
    "Fife-Tacoma",
    "Auburn",
    "Puyallup A & B Areas",
    "Snohomish",
  ],
  involvementOptions: [
    "New Believer",
    "Child Dedication",
    "Baptism",
    "Join Home Fellowship",
    "New Member Classes",
    "Sunday School Registration",
    "Join a Department",
    "Prayer Request",
    "Contact Our Office",
  ],
};

export const VERIFIED_PRAYER_CONTENT = {
  lead: "Lead: Pastor Njoroge",
  body: "Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing. Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey. Together, we foster a vibrant culture of prayer that strengthens our community and impacts lives profoundly.",
  primaryImage: {
    url: "/images/leadership/pastor-steve-prayer.jpg",
    alt: "Prayer ministry at Jubilee Covenant Ministries",
  },
  secondaryImage: {
    url: "/images/ministries/intercessory-ministry.jpg",
    alt: "Intercessory prayer gathering at Jubilee Covenant Ministries",
  },
};

export const VERIFIED_GALLERY_PHOTOS: ImageAsset[] = [
  {
    url: "/images/leadership/pastor-steve-and-pst-shiku.jpg",
    alt: "Pastors of Jubilee Covenant Ministries",
  },
  {
    url: "/images/leadership/pastor-steve-prayer.jpg",
    alt: "Prayer moment at Jubilee Covenant Ministries",
  },
  {
    url: "/images/ministries/praise-and-worship-ministry.jpg",
    alt: "Praise and worship at Jubilee Covenant Ministries",
  },
  {
    url: "/images/ministries/intercessory-ministry.jpg",
    alt: "Intercessory prayer at Jubilee Covenant Ministries",
  },
  {
    url: "/images/ministries/womens-ministry.jpg",
    alt: "Women’s Ministry fellowship at Jubilee Covenant Ministries",
  },
  {
    url: "/images/ministries/jcc-teens-ministry.jpg",
    alt: "JCC Teens Ministry gathering",
  },
  {
    url: "/images/ministries/jcc-kidz-activity.jpg",
    alt: "JCC Kidz Church activity",
  },
  {
    url: "/images/ministries/jcc-kidz-church.jpg",
    alt: "Children worshipping at JCC Kidz Church",
  },
  {
    url: "/images/gallery/community-gathering-1.jpg",
    alt: "Jubilee Covenant Ministries community gathering",
  },
  {
    url: "/images/gallery/church-event-2.jpg",
    alt: "Jubilee Covenant Ministries church event",
  },
  {
    url: "/images/gallery/worship-gathering-3.jpg",
    alt: "Worship gathering at Jubilee Covenant Ministries",
  },
  {
    url: "/images/gallery/fellowship-moment-4.jpg",
    alt: "Fellowship moment at Jubilee Covenant Ministries",
  },
];

export async function getAboutPageData(): Promise<ResolvedAboutPage> {
  const raw = await sanityFetch<RawAboutPage>({
    query: ABOUT_PAGE_QUERY,
    tags: ["aboutPage"],
  });

  if (!raw) {
    return FALLBACK_ABOUT_PAGE;
  }

  const introParagraphs = blocksToParagraphs(raw.introBody);
  const missionParagraphs = blocksToParagraphs(raw.missionBody);
  const pastorParagraphs = blocksToParagraphs(raw.pastorBio);
  const heroImage = resolveSanityImage(raw.heroImage);
  const introImage = resolveSanityImage(raw.introImage);
  const pastorImage = resolveSanityImage(raw.pastorImage);
  const pastorSecondaryImage = resolveSanityImage(
    raw.pastorSecondaryImage,
  );
  const pastorThirdImage = resolveSanityImage(raw.pastorThirdImage);
  const getInvolvedBackgroundImage = resolveSanityImage(
    raw.getInvolvedSection?.backgroundImage,
  );
  const visionPillars = (raw.visionPillars ?? [])
    .map((item) => item.trim())
    .filter(Boolean);
  const beliefs = (raw.beliefs ?? [])
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    heroEyebrow: raw.heroEyebrow || FALLBACK_ABOUT_PAGE.heroEyebrow,
    introHeading: raw.introHeading || FALLBACK_ABOUT_PAGE.introHeading,
    heroImage: heroImage || FALLBACK_ABOUT_PAGE.heroImage,
    introParagraphs:
      introParagraphs.length > 0
        ? introParagraphs
        : FALLBACK_ABOUT_PAGE.introParagraphs,
    introImage: introImage || FALLBACK_ABOUT_PAGE.introImage,
    missionHeading: raw.missionHeading || FALLBACK_ABOUT_PAGE.missionHeading,
    missionParagraphs:
      missionParagraphs.length > 0
        ? missionParagraphs
        : FALLBACK_ABOUT_PAGE.missionParagraphs,
    visionHeading: raw.visionHeading || FALLBACK_ABOUT_PAGE.visionHeading,
    visionIntro: raw.visionIntro || FALLBACK_ABOUT_PAGE.visionIntro,
    visionPillars:
      visionPillars.length > 0
        ? visionPillars
        : FALLBACK_ABOUT_PAGE.visionPillars,
    statementOfFaithSummary:
      raw.statementOfFaithSummary ||
      FALLBACK_ABOUT_PAGE.statementOfFaithSummary,
    beliefsHeading: raw.beliefsHeading || FALLBACK_ABOUT_PAGE.beliefsHeading,
    beliefsIntro: raw.beliefsIntro || FALLBACK_ABOUT_PAGE.beliefsIntro,
    beliefs: beliefs.length > 0 ? beliefs : FALLBACK_ABOUT_PAGE.beliefs,
    pastorHeading: raw.pastorHeading || FALLBACK_ABOUT_PAGE.pastorHeading,
    pastorParagraphs:
      pastorParagraphs.length > 0
        ? pastorParagraphs
        : FALLBACK_ABOUT_PAGE.pastorParagraphs,
    pastorImage: pastorImage || FALLBACK_ABOUT_PAGE.pastorImage,
    pastorSecondaryImage:
      pastorSecondaryImage || FALLBACK_ABOUT_PAGE.pastorSecondaryImage,
    pastorThirdImage: pastorThirdImage || FALLBACK_ABOUT_PAGE.pastorThirdImage,
    getInvolvedSection: {
      heading:
        raw.getInvolvedSection?.heading ||
        FALLBACK_ABOUT_PAGE.getInvolvedSection.heading,
      description:
        raw.getInvolvedSection?.description ||
        FALLBACK_ABOUT_PAGE.getInvolvedSection.description,
      ctaLabel:
        raw.getInvolvedSection?.ctaLabel ||
        FALLBACK_ABOUT_PAGE.getInvolvedSection.ctaLabel,
      ctaUrl:
        raw.getInvolvedSection?.ctaUrl ||
        FALLBACK_ABOUT_PAGE.getInvolvedSection.ctaUrl,
      backgroundImage:
        getInvolvedBackgroundImage ||
        FALLBACK_ABOUT_PAGE.getInvolvedSection.backgroundImage,
    },
    seoTitle: raw.seoTitle || FALLBACK_ABOUT_PAGE.seoTitle,
    seoDescription: raw.seoDescription || FALLBACK_ABOUT_PAGE.seoDescription,
  };
}

function mapSanityMinistry(raw: RawMinistryFull): ResolvedMinistry | null {
  const fallback = raw.slug
    ? FALLBACK_MINISTRIES.find((item) => item.slug === raw.slug)
    : undefined;
  const image = resolveSanityImage(raw.featuredImage) ?? fallback?.image;
  if (!raw.title || !raw.slug || !image) {
    return null;
  }

  const paragraphs = blocksToParagraphs(raw.description);
  const mappedValues = (raw.values ?? [])
    .filter((v): v is { label: string; text: string } =>
      Boolean(v.label?.trim() && v.text?.trim()),
    )
    .map((v) => ({ label: v.label, text: v.text }));

  const values =
    mappedValues.length > 0 ? mappedValues : fallback?.values;

  const secondaryImage =
    resolveSanityImage(raw.secondaryImage) ?? fallback?.secondaryImage;

  const effectiveParagraphs =
    paragraphs.length > 0 ? paragraphs : (fallback?.paragraphs ?? []);

  const leaders = raw.leaders || fallback?.leaders || undefined;
  const subtitle = raw.subtitle || fallback?.subtitle || undefined;
  const footerNote = raw.footerNote || fallback?.footerNote || undefined;
  const meetingSchedule = raw.meetingSchedule || undefined;
  const summary = raw.summary || fallback?.summary || undefined;

  const hasMeaningfulAdditionalContent =
    effectiveParagraphs.length > 1 ||
    Boolean(
      (effectiveParagraphs[0] && effectiveParagraphs[0] !== summary) ||
        leaders ||
        meetingSchedule ||
        footerNote ||
        secondaryImage ||
        (values && values.length > 0),
    );

  return {
    id: raw._id || raw.slug,
    slug: raw.slug,
    title: raw.title,
    subtitle,
    leaders,
    summary,
    paragraphs: effectiveParagraphs,
    values,
    footerNote,
    meetingSchedule,
    image,
    secondaryImage,
    hasDetailPage: effectiveParagraphs.length > 0 && hasMeaningfulAdditionalContent,
  };
}

export async function getAllMinistries(): Promise<ResolvedMinistry[]> {
  const raw = await sanityFetch<RawMinistryFull[]>({
    query: MINISTRIES_QUERY,
    tags: ["ministry"],
  });

  if (!raw || raw.length === 0) {
    return FALLBACK_MINISTRIES;
  }

  const mapped = raw
    .map(mapSanityMinistry)
    .filter((item): item is ResolvedMinistry => item !== null);

  return mapped.length > 0 ? mapped : FALLBACK_MINISTRIES;
}

export async function getMinistryBySlug(
  slug: string,
): Promise<ResolvedMinistry | null> {
  const raw = await sanityFetch<RawMinistryFull>({
    query: MINISTRY_BY_SLUG_QUERY,
    params: { slug },
    tags: ["ministry"],
  });

  if (raw) {
    return mapSanityMinistry(raw);
  }

  const fallback = FALLBACK_MINISTRIES.find((item) => item.slug === slug);
  return fallback ?? null;
}

const FALLBACK_EVENTS: ResolvedEvent[] = [
  {
    id: "hello-gorgeous",
    slug: "hello-gorgeous",
    title: "Hello Gorgeous",
    summary:
      "You were made to shine — join us for a day full of joy, beauty, and unforgettable moments.",
    externalUrl: "https://jcckent.org/hellog/",
    imagePosition: "object-[50%_15%]",
    image: {
      url: "/images/events/hello-gorgeous.jpg",
      alt: "Hello Gorgeous gathering at Jubilee Covenant Ministries",
    },
  },
  {
    id: "sounds-of-abundance",
    slug: "sounds-of-abundance",
    title: "Sounds of Abundance",
    summary:
      "Where music, intention, and energy align to unlock your fullest potential.",
    imagePosition: "object-[40%_18%]",
    image: {
      url: "/images/events/sounds.jpeg",
      alt: "Sounds of Abundance worship event at Jubilee Covenant Ministries",
    },
  },
  {
    id: "kidz-festival",
    slug: "kidz-festival",
    title: "Kidz Festival",
    summary:
      "Join us at the Kids Festival — a day full of fun, laughter, and adventure for the whole family!",
    imagePosition: "object-[50%_20%]",
    image: {
      url: "/images/events/kidz.jpeg",
      alt: "Kidz Festival at Jubilee Covenant Ministries",
    },
  },
  {
    id: "ladies-cruise",
    slug: "ladies-cruise",
    title: "Ladies Cruise",
    imagePosition: "object-[45%_15%]",
    image: {
      url: "/images/events/ladies.jpeg",
      alt: "Ladies Cruise gathering at Jubilee Covenant Ministries",
    },
  },
  {
    id: "mens-breakfast",
    slug: "mens-breakfast",
    title: "Men's Breakfast",
    imagePosition: "object-[50%_15%]",
    image: {
      url: "/images/events/mens.jpeg",
      alt: "Men's Breakfast at Jubilee Covenant Ministries",
    },
  },
  {
    id: "judah-praise",
    slug: "judah-praise",
    title: "Judah Praise",
    imagePosition: "object-[45%_14%]",
    image: {
      url: "/images/events/judah.jpeg",
      alt: "Judah Praise gathering at Jubilee Covenant Ministries",
    },
  },
];

export function formatEventDateTime(
  startDate?: string,
  endDate?: string,
): string | null {
  if (!startDate) {
    return null;
  }
  const start = new Date(startDate);
  if (Number.isNaN(start.getTime())) {
    return null;
  }

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Nairobi",
    dateStyle: "long",
    timeStyle: "short",
  });

  if (!endDate) {
    return `${formatter.format(start)} EAT`;
  }

  const end = new Date(endDate);
  if (Number.isNaN(end.getTime())) {
    return `${formatter.format(start)} EAT`;
  }

  const sameDay =
    start.toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" }) ===
    end.toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });

  if (sameDay) {
    const timeOnly = new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Nairobi",
      timeStyle: "short",
    }).format(end);
    return `${formatter.format(start)} – ${timeOnly} EAT`;
  }

  return `${formatter.format(start)} – ${formatter.format(end)} EAT`;
}

function mapSanityEvent(e: RawEvent, idx: number): ResolvedEvent | null {
  if (!e._id || !e.title || e.isVisible === false) {
    return null;
  }
  const fallbackMatch = e.slug
    ? FALLBACK_EVENTS.find((item) => item.slug === e.slug)
    : undefined;
  const details = blocksToParagraphs(e.description);

  return {
    id: e._id || fallbackMatch?.id || `event-${idx}`,
    slug: e.slug || fallbackMatch?.slug || `event-${idx}`,
    title: e.title,
    startDate: e.startDate || undefined,
    endDate: e.endDate || undefined,
    location: e.location || undefined,
    summary: e.summary || undefined,
    details: details.length > 0 ? details : undefined,
    externalUrl: e.externalUrl || undefined,
    registrationUrl: e.registrationUrl || undefined,
    isFeatured: e.isFeatured ?? true,
    imagePosition: fallbackMatch?.imagePosition,
    image: resolveSanityImage(e.featuredImage) || fallbackMatch?.image,
  };
}

export async function getUpcomingEvents(): Promise<ResolvedEvent[]> {
  const raw = await sanityFetch<RawEvent[]>({
    query: UPCOMING_EVENTS_QUERY,
    tags: ["event"],
  });

  if (!raw || raw.length === 0) {
    return [];
  }

  return raw
    .filter((e) => Boolean(e.title && e.startDate))
    .map((e, idx) => mapSanityEvent(e, idx))
    .filter((e): e is ResolvedEvent => e !== null);
}

export async function getAllEvents(): Promise<ResolvedEvent[]> {
  const catalog = await sanityFetch<RawEventsCatalog>({
    query: EVENTS_CATALOG_QUERY,
    tags: ["event"],
  });

  if (!catalog || (catalog.totalCount ?? 0) === 0) {
    return FALLBACK_EVENTS;
  }

  return (catalog.events ?? [])
    .map((e, idx) => mapSanityEvent(e, idx))
    .filter((e): e is ResolvedEvent => e !== null);
}

export async function getHomepageEvents(): Promise<ResolvedEvent[]> {
  const [homeResult, allEvents] = await Promise.all([
    sanityFetch<RawHomeEventsResult>({
      query: HOME_EVENTS_QUERY,
      tags: ["homePage", "event"],
    }),
    getAllEvents(),
  ]);

  const curated = (homeResult?.featuredEvents ?? [])
    .filter((item): item is RawEvent => item !== null)
    .map((e, idx) => mapSanityEvent(e, idx))
    .filter((e): e is ResolvedEvent => e !== null);

  if (curated.length > 0) {
    return curated;
  }

  return allEvents.filter((event) => event.isFeatured !== false);
}

export async function getEventBySlug(
  slug: string,
): Promise<ResolvedEvent | null> {
  const events = await getAllEvents();
  const matched = events.find((event) => event.slug === slug);
  return matched ?? null;
}

export async function getSermons(): Promise<ResolvedSermon[]> {
  const raw = await sanityFetch<RawSermon[]>({
    query: SERMONS_QUERY,
    tags: ["sermon"],
  });

  if (!raw || raw.length === 0) {
    return [];
  }

  return raw
    .filter((s): s is RawSermon & { title: string; date: string } =>
      Boolean(s.title && s.date && (s.videoUrl || s.audioUrl)),
    )
    .map((s, idx) => ({
      id: s._id || `sermon-${idx}`,
      slug: s.slug || `sermon-${idx}`,
      title: s.title,
      date: s.date,
      speaker: s.speaker || undefined,
      series: s.series || undefined,
      scriptureReference: s.scriptureReference || undefined,
      videoUrl: s.videoUrl || undefined,
      audioUrl: s.audioUrl || undefined,
      summary: s.summary || undefined,
      thumbnail: resolveSanityImage(s.thumbnail) || undefined,
    }));
}
