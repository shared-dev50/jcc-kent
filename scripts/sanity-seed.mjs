#!/usr/bin/env node
import { createClient } from "@sanity/client";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

const ARGS = new Set(process.argv.slice(2));
const IS_DRY_RUN = ARGS.has("--dry-run");
const PATCH_MISSING = ARGS.has("--patch-missing");
const SHOW_HELP = ARGS.has("--help") || ARGS.has("-h");

if (SHOW_HELP) {
  console.log(`Usage: node --env-file-if-exists=.env.local scripts/sanity-seed.mjs [options]

Populates a Sanity dataset with verified JCC Kent content from the website audit.
Safe to run repeatedly: existing documents (published or draft) are skipped by default.

Options:
  --dry-run        Validate payload and print planned documents/assets without connecting to Sanity.
  --patch-missing  For existing published documents, fill missing top-level fields via setIfMissing
                   without overwriting populated fields.
  -h, --help       Show this help message.

Required environment variables (not needed for --dry-run):
  NEXT_PUBLIC_SANITY_PROJECT_ID
  NEXT_PUBLIC_SANITY_DATASET
  SANITY_API_WRITE_TOKEN        (server-only write token; never prefix with NEXT_PUBLIC_)
`);
  process.exit(0);
}

const IMAGE_SOURCE_NAMESPACE = "jcckent-local-verified";

const IMAGE_MANIFEST = {
  logo: {
    file: "public/images/brand/jcc-logo.png",
    alt: "Jubilee Covenant Ministries",
  },
  hero1: {
    file: "public/images/hero/hero-worship-main.jpg",
    alt: "Congregation worshipping together at Jubilee Covenant Ministries",
  },
  hero2: {
    file: "public/images/hero/hero-sunday-worship-1.jpg",
    alt: "Sunday worship gathering at Jubilee Covenant Ministries",
  },
  hero3: {
    file: "public/images/hero/hero-praise-worship-2.jpg",
    alt: "Praise and worship at Jubilee Covenant Ministries",
  },
  hero4: {
    file: "public/images/hero/hero-church-family-3.jpg",
    alt: "Church family gathered in worship at Jubilee Covenant Ministries",
  },
  hero5: {
    file: "public/images/hero/hero-fellowship-4.jpg",
    alt: "Worship and fellowship at Jubilee Covenant Ministries",
  },
  hero6: {
    file: "public/images/hero/hero-community-worship-5.jpg",
    alt: "Community worship at Jubilee Covenant Ministries",
  },
  hero7: {
    file: "public/images/hero/hero-congregation-6.jpg",
    alt: "Jubilee Covenant Ministries congregation in Kent, Washington",
  },
  welcome: {
    file: "public/images/community/welcome.jpeg",
    alt: "Community fellowship at Jubilee Covenant Ministries",
  },
  getInvolved: {
    file: "public/images/community/get-involved.jpg",
    alt: "Home fellowship community at Jubilee Covenant Ministries",
  },
  pastorDesk: {
    file: "public/images/leadership/steve1.jpg",
    alt: "Pastor Steve Ndegwa speaking at Jubilee Covenant Ministries",
  },
  pastor1: {
    file: "public/images/leadership/pastor1.jpeg",
    alt: "Pastor Steve Ndegwa preaching at Jubilee Covenant Ministries",
  },
  pastor2: {
    file: "public/images/leadership/pastor2.jpeg",
    alt: "Pastor Steve Ndegwa ministering during worship at Jubilee Covenant Ministries",
  },
  pastor3: {
    file: "public/images/leadership/pastor3.jpeg",
    alt: "Pastor Steve Ndegwa speaking at Jubilee Covenant Ministries",
  },
  women: {
    file: "public/images/ministries/womens-ministry.jpg",
    alt: "Women’s Ministry at Jubilee Covenant Ministries",
  },
  kidzPrimary: {
    file: "public/images/ministries/jcc-kidz-church.jpg",
    alt: "JCC Kidz Church at Jubilee Covenant Ministries",
  },
  kidzSecondary: {
    file: "public/images/ministries/jcc-kidz-activity.jpg",
    alt: "Children participating in JCC Kidz Church",
  },
  teens: {
    file: "public/images/ministries/jcc-teens-ministry.jpg",
    alt: "JCC Teens Ministry at Jubilee Covenant Ministries",
  },
  intercessory: {
    file: "public/images/ministries/intercessory-ministry.jpg",
    alt: "Intercessory Ministry praying at Jubilee Covenant Ministries",
  },
  worship: {
    file: "public/images/ministries/praise-and-worship-ministry.jpg",
    alt: "Praise & Worship Ministry at Jubilee Covenant Ministries",
  },
  men: {
    file: "public/images/ministries/mens-ministry.jpg",
    alt: "Men’s Ministry at Jubilee Covenant Ministries",
  },
  outreach: {
    file: "public/images/ministries/outreach-ministry.jpg",
    alt: "Outreach Ministry at Jubilee Covenant Ministries",
  },
  hospitality: {
    file: "public/images/ministries/hospitality-ministry.jpg",
    alt: "Hospitality ministry at Jubilee Covenant Ministries",
  },
  churchKeepers: {
    file: "public/images/ministries/church-keepers-ministry.jpg",
    alt: "Church Keepers ministry at Jubilee Covenant Ministries",
  },
  couples: {
    file: "public/images/ministries/couples-ministry.jpg",
    alt: "Couples Ministry at Jubilee Covenant Ministries",
  },
  eventHelloGorgeous: {
    file: "public/images/events/hello-gorgeous.jpg",
    alt: "Hello Gorgeous gathering at Jubilee Covenant Ministries",
  },
  eventSounds: {
    file: "public/images/events/sounds.jpeg",
    alt: "Sounds of Abundance worship event at Jubilee Covenant Ministries",
  },
  eventKidz: {
    file: "public/images/events/kidz.jpeg",
    alt: "Kidz Festival at Jubilee Covenant Ministries",
  },
  eventLadies: {
    file: "public/images/events/ladies.jpeg",
    alt: "Ladies Cruise gathering at Jubilee Covenant Ministries",
  },
  eventMens: {
    file: "public/images/events/mens.jpeg",
    alt: "Men's Breakfast at Jubilee Covenant Ministries",
  },
  eventJudah: {
    file: "public/images/events/judah.jpeg",
    alt: "Judah Praise gathering at Jubilee Covenant Ministries",
  },
};

function portableTextBlocks(prefix, paragraphs) {
  return paragraphs.map((text, index) => ({
    _type: "block",
    _key: `${prefix}-p${index + 1}`,
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `${prefix}-p${index + 1}-s1`,
        text,
        marks: [],
      },
    ],
  }));
}

function imageRefPlaceholder(imageKey) {
  return { __imageKey: imageKey };
}

function buildSeedDocuments() {
  const ministries = [
    {
      _id: "ministry-womens-ministry",
      _type: "ministry",
      title: "Women’s Ministry",
      slug: { _type: "slug", current: "womens-ministry" },
      subtitle: "Women's Ministry - Women of Virtue",
      summary:
        "Step into a world of empowerment and inspiration with the Women of Virtue ministry, where wisdom and strength flourish, inspired by the remarkable biblical figure Deborah. Our mission is to uplift women, encouraging them to embrace their God-given potential by proclaiming His Word and living as doers of His will. Join us for regular gatherings filled with fellowship, enriching Bible studies, and transformative workshops that promote spiritual growth, mentorship, and community service.",
      description: portableTextBlocks("womens", [
        "Step into a world of empowerment and inspiration with the Women of Virtue ministry, where wisdom and strength flourish, inspired by the remarkable biblical figure Deborah. Our mission is to uplift women, encouraging them to embrace their God-given potential by proclaiming His Word and living as doers of His will. Join us for regular gatherings filled with fellowship, enriching Bible studies, and transformative workshops that promote spiritual growth, mentorship, and community service.",
        "Through our outreach programs, we nurture and support one another on our faith journeys, creating a vibrant environment where women can thrive both spiritually and personally. Come be part of a sisterhood that celebrates and cultivates the beauty of faith!",
      ]),
      featuredImage: imageRefPlaceholder("women"),
      displayOrder: 10,
    },
    {
      _id: "ministry-jcc-kidz-church",
      _type: "ministry",
      title: "JCC Kidz Church",
      slug: { _type: "slug", current: "jcc-kidz-church" },
      leaders: "Lead ; Min Joe",
      summary:
        "At JCC, we wholeheartedly believe that children are a precious gift from the Lord, and our Children’s Ministry is passionately dedicated to nurturing their spiritual growth in a safe and welcoming environment. Here, kids can embark on a journey of faith through engaging, age-appropriate lessons and exciting activities. With captivating storytelling, interactive crafts, and fun games, we teach Biblical principles that encourage children to build a personal relationship with God.",
      description: portableTextBlocks("kidz", [
        "At JCC, we wholeheartedly believe that children are a precious gift from the Lord, and our Children’s Ministry is passionately dedicated to nurturing their spiritual growth in a safe and welcoming environment. Here, kids can embark on a journey of faith through engaging, age-appropriate lessons and exciting activities. With captivating storytelling, interactive crafts, and fun games, we teach Biblical principles that encourage children to build a personal relationship with God.",
        "Our enthusiastic volunteers are committed to sharing the love of Christ and instilling lifelong values in each child. We invite you to bring your little ones to a place where they can learn, grow, and experience the joy of faith! By partnering with parents, we help children discover their passion for God in an exciting and nurturing learning environment filled with interactive lessons based on biblical truth, praise, worship, games, activities, and small groups.",
        "We believe that two influences in your child’s life are better than one. While we spend approximately 40 hours a year with your child in our Children’s Ministry, you have about 3,000 hours a year with them at home. Together, the Church and the family can truly demonstrate the heart of Christ.",
        "We welcome You and your child at JCC Kidz Ministry, where faith comes alive and every child is valued!",
      ]),
      values: [
        {
          _type: "ministryValue",
          _key: "kidz-val-safe",
          label: "Safe",
          text: "Your child’s safety is our top priority, ensuring a secure environment for exploration and growth.",
        },
        {
          _type: "ministryValue",
          _key: "kidz-val-fun",
          label: "Fun",
          text: "Getting to know God should be an exciting adventure! We make learning about Jesus enjoyable, so children look forward to coming back each week.",
        },
        {
          _type: "ministryValue",
          _key: "kidz-val-friends",
          label: "Friends",
          text: "Building friendships with peers who share the same beliefs is an incredible experience, fostering a sense of community and belonging.",
        },
      ],
      footerNote: "Our Main Events: Easter Kidz Fest and Summer Vbs / Talent Show.",
      featuredImage: imageRefPlaceholder("kidzPrimary"),
      secondaryImage: imageRefPlaceholder("kidzSecondary"),
      displayOrder: 20,
    },
    {
      _id: "ministry-jcc-teens-ministry",
      _type: "ministry",
      title: "JCC Teens Ministry",
      slug: { _type: "slug", current: "jcc-teens-ministry" },
      subtitle: "Generation Restored",
      leaders: "Led by Min Benny and Joy",
      summary:
        "Welcome to Generation Restored, JCC’s Youth Ministry, where we are committed to guiding youth and young adults on their faith journeys in an ever-changing world. Our engaging events, volunteer opportunities, and career development workshops empower young people to grow spiritually, socially, and personally. We provide a safe space for youth to connect with peers, share the gospel through exciting activities, and exchange inspiring ideas. Join us in equipping the next generation to become leaders in their communities and passionate advocates for Christ!",
      description: portableTextBlocks("teens", [
        "Welcome to Generation Restored, JCC’s Youth Ministry, where we are committed to guiding youth and young adults on their faith journeys in an ever-changing world. Our engaging events, volunteer opportunities, and career development workshops empower young people to grow spiritually, socially, and personally. We provide a safe space for youth to connect with peers, share the gospel through exciting activities, and exchange inspiring ideas. Join us in equipping the next generation to become leaders in their communities and passionate advocates for Christ!",
        "Each of these ministries and many others reflects our unwavering dedication to discipleship, community, and the transformative power of God’s love. We invite you to join us, connect with others, and discover the incredible journey of faith that awaits you at JCC!",
      ]),
      featuredImage: imageRefPlaceholder("teens"),
      displayOrder: 30,
    },
    {
      _id: "ministry-intercessory-ministry",
      _type: "ministry",
      title: "Intercessory Ministry",
      slug: { _type: "slug", current: "intercessory-ministry" },
      leaders: "Lead: Pastor Njoroge",
      summary:
        "Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing. Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey.",
      description: portableTextBlocks("intercessory", [
        "Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing. Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey. Together, we foster a vibrant culture of prayer that strengthens our community and impacts lives profoundly.",
      ]),
      featuredImage: imageRefPlaceholder("intercessory"),
      displayOrder: 40,
    },
    {
      _id: "ministry-praise-worship-ministry",
      _type: "ministry",
      title: "Praise & Worship Ministry",
      slug: { _type: "slug", current: "praise-worship-ministry" },
      leaders: "LED by Pastor David Keen",
      summary:
        "Experience the heartbeat of our congregation through the Praise & Worship Ministry at JCC! Our talented musicians and vocalists lead vibrant worship experiences that draw you closer to God. We prioritize joyous praise and heartfelt worship, recognizing it as a vital expression of our faith. With a diverse repertoire of songs, we aim to create an atmosphere where individuals can encounter God’s love and grace, deepening their spiritual connection. Join us as we lift our voices in worship and usher in the presence of the Holy Spirit!",
      description: portableTextBlocks("worship", [
        "Experience the heartbeat of our congregation through the Praise & Worship Ministry at JCC! Our talented musicians and vocalists lead vibrant worship experiences that draw you closer to God.",
        "We prioritize joyous praise and heartfelt worship, recognizing it as a vital expression of our faith. With a diverse repertoire of songs, we aim to create an atmosphere where individuals can encounter God’s love and grace, deepening their spiritual connection. Join us as we lift our voices in worship and usher in the presence of the Holy Spirit!",
      ]),
      featuredImage: imageRefPlaceholder("worship"),
      displayOrder: 50,
    },
    {
      _id: "ministry-mens-ministry",
      _type: "ministry",
      title: "Men’s Ministry",
      slug: { _type: "slug", current: "mens-ministry" },
      featuredImage: imageRefPlaceholder("men"),
      displayOrder: 60,
    },
    {
      _id: "ministry-outreach-ministry",
      _type: "ministry",
      title: "Outreach Ministry",
      slug: { _type: "slug", current: "outreach-ministry" },
      featuredImage: imageRefPlaceholder("outreach"),
      displayOrder: 70,
    },
    {
      _id: "ministry-hospitality",
      _type: "ministry",
      title: "Hospitality",
      slug: { _type: "slug", current: "hospitality" },
      featuredImage: imageRefPlaceholder("hospitality"),
      displayOrder: 80,
    },
    {
      _id: "ministry-church-keepers",
      _type: "ministry",
      title: "Church Keepers",
      slug: { _type: "slug", current: "church-keepers" },
      featuredImage: imageRefPlaceholder("churchKeepers"),
      displayOrder: 90,
    },
    {
      _id: "ministry-couples-ministry",
      _type: "ministry",
      title: "Couples Ministry",
      slug: { _type: "slug", current: "couples-ministry" },
      featuredImage: imageRefPlaceholder("couples"),
      displayOrder: 100,
    },
  ];

  const events = [
    {
      _id: "event-hello-gorgeous",
      _type: "event",
      title: "Hello Gorgeous",
      slug: { _type: "slug", current: "hello-gorgeous" },
      summary:
        "You were made to shine — join us for a day full of joy, beauty, and unforgettable moments.",
      externalUrl: "https://jcckent.org/hellog/",
      featuredImage: imageRefPlaceholder("eventHelloGorgeous"),
      isFeatured: true,
      isVisible: true,
      displayOrder: 10,
    },
    {
      _id: "event-sounds-of-abundance",
      _type: "event",
      title: "Sounds of Abundance",
      slug: { _type: "slug", current: "sounds-of-abundance" },
      summary:
        "Where music, intention, and energy align to unlock your fullest potential.",
      featuredImage: imageRefPlaceholder("eventSounds"),
      isFeatured: true,
      isVisible: true,
      displayOrder: 20,
    },
    {
      _id: "event-kidz-festival",
      _type: "event",
      title: "Kidz Festival",
      slug: { _type: "slug", current: "kidz-festival" },
      summary:
        "Join us at the Kids Festival — a day full of fun, laughter, and adventure for the whole family!",
      featuredImage: imageRefPlaceholder("eventKidz"),
      isFeatured: true,
      isVisible: true,
      displayOrder: 30,
    },
    {
      _id: "event-ladies-cruise",
      _type: "event",
      title: "Ladies Cruise",
      slug: { _type: "slug", current: "ladies-cruise" },
      featuredImage: imageRefPlaceholder("eventLadies"),
      isFeatured: true,
      isVisible: true,
      displayOrder: 40,
    },
    {
      _id: "event-mens-breakfast",
      _type: "event",
      title: "Men's Breakfast",
      slug: { _type: "slug", current: "mens-breakfast" },
      featuredImage: imageRefPlaceholder("eventMens"),
      isFeatured: true,
      isVisible: true,
      displayOrder: 50,
    },
    {
      _id: "event-judah-praise",
      _type: "event",
      title: "Judah Praise",
      slug: { _type: "slug", current: "judah-praise" },
      featuredImage: imageRefPlaceholder("eventJudah"),
      isFeatured: true,
      isVisible: true,
      displayOrder: 60,
    },
  ];

  const siteSettings = {
    _id: "siteSettings",
    _type: "siteSettings",
    churchName: "Jubilee Covenant Ministries",
    shortName: "JCC Kent",
    logo: imageRefPlaceholder("logo"),
    footerBlurb:
      "Join us in faith and community. Discover our services, events and resources. Together we grow in love, hope and purpose. Connect with us today.",
    addresses: ["827 Central Ave N, Kent WA 98032"],
    email: "info@jcckent.org",
    socialLinks: [
      {
        _type: "socialLink",
        _key: "social-facebook",
        platform: "facebook",
        url: "https://web.facebook.com/jubileecovenant",
      },
    ],
    seoDescription:
      "Welcome to Jubilee Covenant Ministries in Kent, Washington. We love God, and we love people. Join us every Sunday.",
  };

  const heroSlideKeys = [
    "hero1",
    "hero2",
    "hero3",
    "hero4",
    "hero5",
    "hero6",
    "hero7",
  ];

  const homePage = {
    _id: "homePage",
    _type: "homePage",
    heroSlides: heroSlideKeys.map((imageKey, index) => ({
      _type: "heroSlide",
      _key: `hero-slide-${index + 1}`,
      eyebrow: "Jubilee Covenant Ministries",
      headline: "Worship With Us",
      subheadline: "Join us every Sunday",
      image: imageRefPlaceholder(imageKey),
      primaryCtaLabel: "Plan Your Visit",
      primaryCtaHref: "/contact",
    })),
    welcomeSection: {
      heading: "Welcome to Jubilee Covenant Ministries!",
      body: portableTextBlocks("home-welcome", [
        "Welcome to Jubilee Covenant Ministries, where our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All.’",
      ]),
      image: imageRefPlaceholder("welcome"),
    },
    featuredMinistries: ministries.map((m) => ({
      _type: "reference",
      _key: `ref-${m.slug.current}`,
      _ref: m._id,
    })),
    featuredEvents: events.map((ev) => ({
      _type: "reference",
      _key: `ref-${ev.slug.current}`,
      _ref: ev._id,
    })),
    pastorWelcome: {
      heading: "Pastor Steve's Desk",
      body: "We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries. Whether you’re seeking spiritual growth, meaningful relationships, or a place to belong, look no further—you are home. Come and be a part of our journey as we seek to love God and people together.. Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!? You’re Welcome!",
      image: imageRefPlaceholder("pastorDesk"),
    },
    featurePanels: [
      {
        _type: "featurePanel",
        _key: "panel-get-involved",
        title: "Get Involved",
        description:
          "To foster connection and growth, we host exciting home fellowships at various locations every week.",
        href: "/get-involved",
      },
      {
        _type: "featurePanel",
        _key: "panel-vision",
        title: "Vision",
        description:
          "Our vision is rooted in the Great Commission “Go therefore and make disciples of all nations.",
        href: "/about#vision",
      },
      {
        _type: "featurePanel",
        _key: "panel-statement-of-faith",
        title: "Statement of Faith",
        description:
          "We believe in one living and true God, eternally existing in three persons: God the Father, the Son & the Holy Spirit.",
        href: "/about#statement-of-faith",
      },
    ],
    closingCta: {
      heading:
        "At Jubilee Covenant Ministries, you’re not just a guest; you’re family!",
      body: "Join us in faith and community. Discover our services, events and resources. Together we grow in love, hope and purpose. Connect with us today.",
      primaryCtaLabel: "Connect With Us",
      primaryCtaHref: "mailto:info@jcckent.org",
    },
    seoTitle: "Jubilee Covenant Ministries — Kent, WA",
    seoDescription:
      "Welcome to Jubilee Covenant Ministries in Kent, Washington. We love God, and we love people. Join us every Sunday.",
  };

  const aboutPage = {
    _id: "aboutPage",
    _type: "aboutPage",
    heroEyebrow: "Who We Are",
    introHeading: "Jubilee Covenant Ministries",
    heroImage: imageRefPlaceholder("hero4"),
    introBody: portableTextBlocks("about-intro", [
      "Welcome to Jubilee Covenant Ministries, where our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All.’ Our community is filled with warm, expressive individuals who believe in the transformative power of God’s Word, exuberant worship, and the strength of authentic connections.",
      "As a non-denominational family of believers, we come together from various backgrounds and nationalities, united by our profound mission: to love God and share the life-changing good news of His salvation with everyone. We warmly invite you to embark on this exciting journey of faith with us, where you’ll find unwavering support, heartfelt encouragement, and opportunities to make a meaningful difference in the lives of others.",
      "Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!",
    ]),
    introImage: imageRefPlaceholder("welcome"),
    missionHeading: "Mission Statement",
    missionBody: portableTextBlocks("about-mission", [
      "At Jubilee Covenant Ministries, our guiding principle is encapsulated in the words: “WE LOVE GOD & WE LOVE PEOPLE” Inspired by the Great Commandment, we strive to love the Lord with all our heart, soul, and mind, and to love our neighbors as ourselves. This commitment drives us to fulfill God’s purposes through worship, fellowship, ministry, evangelism, and discipleship.",
      "We are dedicated to bringing people into our church family through heartfelt fellowship, building them up through discipleship, and training them to serve God with their unique gifts and talents. Together, we are doers of the Word, not just hearers.",
    ]),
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
    pastorBio: portableTextBlocks("about-pastor", [
      "When the name “Pastor Steve Ndegwa” comes up, a heartfelt sentiment resonates among all who know him: “Pastor loves people.” His warm, inviting smile and genuine concern for everyone he encounters—regardless of age, race, gender, or social status—truly set him apart. With a remarkable ability to connect with individuals from all walks of life, Pastor Steve ensures that no one ever feels overlooked. His attentiveness, whether speaking to the young or the elderly, is felt by all around him. People often remark, “Pastor has a big heart,” and it’s clear that his compassion and care create an environment where everyone feels valued and embraced.",
      "Recognized as a dynamic preacher and a passionate, practical teacher of the Word of God, Pastor Steve’s impactful ministry has made him over the years a sought-after speaker at numerous national and international Christian conventions. His prophetic gifting and profound insights into Scripture captivate audiences, leading to transformative experiences that change lives around the globe. Many have witnessed incredible moves of the Holy Spirit during his ministrations, highlighted by miraculous healings, deliverances, and salvations. Countless individuals have experienced financial breakthroughs and restoration, igniting a renewed commitment to serving God through the biblical principles he passionately imparts.",
      "Pastor Steve is fortunate to share his life and ministry with his wife, Pst. Dr. Shiku Ndegwa, a powerful teacher in her own right and an invaluable source of support. Her messages resonate deeply, presenting God’s Word with clarity and practicality. With a heart for the youth and women, she is dedicated to nurturing young people's faith and helping them realize their God-given potential in their careers. As a fervent intercessor, she is deeply passionate about prayer. Together, Pastor Steve and Pst. Dr. Shiku embody a profound commitment to their ministry and the body of Christ, reflecting their genuine love for people. They are proud parents of three amazing boys who actively serve alongside them.",
      "As the lead pastor and president of Jubilee Covenant Ministries, Pastor Steve holds an impressive array of academic qualifications, including degrees in Biblical Studies, Cross Cultural Studies, and an associate degree in Theological Studies, all acquired in California, along with an associate degree in ministry leadership and executive management from Regent University. His ministry journey began at the tender age of 12, and he has served in various capacities before stepping into his role as senior pastor. With a heart overflowing with compassion and a passion for the Gospel, Pastor Steve Ndegwa continues to make a profound impact in the lives of many, inviting all to experience the boundless love and grace of Christ.",
    ]),
    pastorImage: imageRefPlaceholder("pastor1"),
    pastorSecondaryImage: imageRefPlaceholder("pastor2"),
    pastorThirdImage: imageRefPlaceholder("pastor3"),
    getInvolvedSection: {
      heading: "Get Involved",
      description:
        "To foster connection and growth, we host exciting home fellowships at various locations every week from 7 PM to 8:30 PM. Join us in one of the following areas: Kent, Renton, Federal Way, Fife-Tacoma, Auburn, Puyallup A & B Areas and Snohomish",
      ctaLabel: "GET INVOLVED TODAY",
      ctaUrl: "https://jcckent.org/get-involved/",
      backgroundImage: imageRefPlaceholder("getInvolved"),
    },
    seoTitle: "About Us",
    seoDescription:
      "Learn about Jubilee Covenant Ministries in Kent, Washington — our mission, vision, beliefs, and pastoral leadership.",
  };

  // Seed ministries and events first so homepage references resolve cleanly.
  return [...ministries, ...events, siteSettings, aboutPage, homePage];
}

function collectImageKeys(value, refs = []) {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectImageKeys(item, refs);
    }
    return refs;
  }
  if (value && typeof value === "object") {
    if (typeof value.__imageKey === "string") {
      refs.push(value.__imageKey);
      return refs;
    }
    for (const nested of Object.values(value)) {
      collectImageKeys(nested, refs);
    }
  }
  return refs;
}

function replaceImagePlaceholders(value, assetIdsByKey) {
  if (Array.isArray(value)) {
    return value.map((item) => replaceImagePlaceholders(item, assetIdsByKey));
  }
  if (value && typeof value === "object") {
    if (typeof value.__imageKey === "string") {
      const manifestEntry = IMAGE_MANIFEST[value.__imageKey];
      const assetId = assetIdsByKey.get(value.__imageKey);
      if (!manifestEntry || !assetId) {
        throw new Error(`Missing resolved Sanity asset for image key: ${value.__imageKey}`);
      }
      return {
        _type: "image",
        alt: manifestEntry.alt,
        asset: {
          _type: "reference",
          _ref: assetId,
        },
      };
    }
    const resolved = {};
    for (const [k, v] of Object.entries(value)) {
      resolved[k] = replaceImagePlaceholders(v, assetIdsByKey);
    }
    return resolved;
  }
  return value;
}

function validateSeedDocuments(documents) {
  const seenIds = new Set();
  for (const doc of documents) {
    if (!doc._id || !doc._type) {
      throw new Error("Every seed document must have _id and _type.");
    }
    if (seenIds.has(doc._id)) {
      throw new Error(`Duplicate document _id in seed payload: ${doc._id}`);
    }
    seenIds.add(doc._id);
  }

  const imageKeys = collectImageKeys(documents);
  const uniqueFiles = new Map();
  let reusedCount = 0;

  for (const key of imageKeys) {
    const entry = IMAGE_MANIFEST[key];
    if (!entry) {
      throw new Error(`Unknown image key in seed payload: ${key}`);
    }
    const resolvedPath = path.resolve(process.cwd(), entry.file);
    if (!existsSync(resolvedPath)) {
      throw new Error(`Verified local image file not found: ${entry.file}`);
    }
    if (uniqueFiles.has(entry.file)) {
      reusedCount += 1;
    } else {
      uniqueFiles.set(entry.file, key);
    }
  }

  return {
    totalRefs: imageKeys.length,
    uniqueCount: uniqueFiles.size,
    reusedCount,
    uniqueKeys: Array.from(new Set(imageKeys)),
  };
}

function getContentTypeForFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  return "image/jpeg";
}

async function ensureImageAsset(client, file, assetCacheByFile) {
  if (assetCacheByFile.has(file)) {
    return { assetId: assetCacheByFile.get(file), status: "reused-memory" };
  }

  const existingId = await client.fetch(
    `*[_type == "sanity.imageAsset" && source.name == $sourceName && source.id == $file][0]._id`,
    { sourceName: IMAGE_SOURCE_NAMESPACE, file },
  );

  if (existingId) {
    assetCacheByFile.set(file, existingId);
    return { assetId: existingId, status: "reused-sanity" };
  }

  const resolvedPath = path.resolve(process.cwd(), file);
  const buffer = await readFile(resolvedPath);
  const contentType = getContentTypeForFile(resolvedPath);
  const filename = path.basename(resolvedPath);

  const uploaded = await client.assets.upload("image", buffer, {
    filename,
    contentType,
    source: {
      name: IMAGE_SOURCE_NAMESPACE,
      id: file,
    },
  });

  assetCacheByFile.set(file, uploaded._id);
  return { assetId: uploaded._id, status: "uploaded" };
}

function getRequiredEnv() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "";
  const apiVersion =
    process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2026-01-01";
  const token = process.env.SANITY_API_WRITE_TOKEN?.trim() || "";

  const missing = [];
  if (!projectId || !/^[a-z0-9-]+$/.test(projectId)) {
    missing.push("NEXT_PUBLIC_SANITY_PROJECT_ID");
  }
  if (!dataset) {
    missing.push("NEXT_PUBLIC_SANITY_DATASET");
  }
  if (!token) {
    missing.push("SANITY_API_WRITE_TOKEN");
  }

  if (missing.length > 0) {
    console.error(
      "Cannot run live Sanity seed: missing or invalid environment variables:",
    );
    for (const name of missing) {
      console.error(`  - ${name}`);
    }
    console.error(
      "\nProvide these in .env.local (or pass them via environment) and run again.\n" +
        "To inspect the migration plan without connecting to Sanity, run:\n" +
        "  npm run sanity:seed:dry-run",
    );
    process.exit(1);
  }

  return { projectId, dataset, apiVersion, token };
}

async function main() {
  const documents = buildSeedDocuments();
  const imageStats = validateSeedDocuments(documents);

  if (IS_DRY_RUN) {
    console.log("Sanity Seed — Dry Run (no network requests or writes)\n");
    console.log(
      `Mode: ${PATCH_MISSING ? "createIfNotExists + patch-missing" : "createIfNotExists (skip existing published/draft docs)"}`,
    );
    console.log(`Documents planned (${documents.length} total):`);
    for (const doc of documents) {
      let label = `${doc._type}  ${doc._id} (singleton)`;
      if (doc._type === "ministry") {
        label = `${doc._type}  ${doc._id} (order ${doc.displayOrder}, ${doc.description ? "full verified copy" : "name + photo only"})`;
      } else if (doc._type === "event") {
        label = `${doc._type}  ${doc._id} (order ${doc.displayOrder}, ${doc.externalUrl ? "external URL" : "internal detail page"})`;
      }
      console.log(`  - ${label}`);
    }
    console.log(
      `\nImages planned: ${imageStats.totalRefs} references -> ${imageStats.uniqueCount} unique local photographs verified (${imageStats.reusedCount} reused across sections).`,
    );
    console.log(
      "Intentionally excluded: 0 sermons, 0 announcements (no live entries confirmed yet).",
    );
    return;
  }

  const { projectId, dataset, apiVersion, token } = getRequiredEnv();

  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  });

  console.log(
    `Starting Sanity seed for project "${projectId}" (dataset: "${dataset}")...`,
  );
  console.log(
    `Strategy: ${PATCH_MISSING ? "create new documents; patch missing fields only on existing published documents" : "create new documents only; skip existing published or draft documents"}`,
  );

  // Determine which documents actually need writes before uploading images,
  // avoiding unnecessary network fetches when all documents already exist.
  const docStatuses = [];
  for (const doc of documents) {
    const existingIds = await client.fetch(
      `*[_id in [$id, $draftId]]._id`,
      { id: doc._id, draftId: `drafts.${doc._id}` },
    );
    const hasPublished = existingIds.includes(doc._id);
    const hasDraft = existingIds.includes(`drafts.${doc._id}`);
    docStatuses.push({ doc, hasPublished, hasDraft });
  }

  const docsNeedingImages = docStatuses
    .filter(({ hasPublished, hasDraft }) => {
      if (!hasPublished && !hasDraft) return true;
      if (PATCH_MISSING && hasPublished) return true;
      return false;
    })
    .map(({ doc }) => doc);

  const neededImageKeys = Array.from(new Set(collectImageKeys(docsNeedingImages)));
  const assetCacheByFile = new Map();
  const assetIdsByKey = new Map();
  let uploadedCount = 0;
  let reusedCount = 0;

  for (const key of neededImageKeys) {
    const entry = IMAGE_MANIFEST[key];
    const result = await ensureImageAsset(client, entry.file, assetCacheByFile);
    assetIdsByKey.set(key, result.assetId);
    if (result.status === "uploaded") {
      uploadedCount += 1;
    } else {
      reusedCount += 1;
    }
  }

  if (neededImageKeys.length > 0) {
    console.log(
      `Images processed: ${uploadedCount} uploaded, ${reusedCount} reused.`,
    );
  }

  let createdCount = 0;
  let patchedCount = 0;
  let skippedCount = 0;

  for (const { doc, hasPublished, hasDraft } of docStatuses) {
    if (!hasPublished && !hasDraft) {
      const resolvedDoc = replaceImagePlaceholders(doc, assetIdsByKey);
      await client.createIfNotExists(resolvedDoc);
      createdCount += 1;
      console.log(`  [created] ${doc._type}:${doc._id}`);
      continue;
    }

    if (PATCH_MISSING && hasPublished) {
      const resolvedDoc = replaceImagePlaceholders(doc, assetIdsByKey);
      const { _id, _type, ...fields } = resolvedDoc;
      void _type;
      await client.patch(_id).setIfMissing(fields).commit();
      patchedCount += 1;
      console.log(`  [patched-missing] ${doc._type}:${doc._id}`);
      continue;
    }

    skippedCount += 1;
    const reason = hasPublished ? "already published" : "draft exists";
    console.log(`  [skipped] ${doc._type}:${doc._id} (${reason})`);
  }

  console.log(
    `\nSeed complete: ${createdCount} created, ${patchedCount} patched-missing, ${skippedCount} skipped.`,
  );
}

main().catch((error) => {
  console.error(
    "Sanity seed failed:",
    error instanceof Error ? error.message : String(error),
  );
  process.exit(1);
});
