# Comprehensive Content Audit: `https://jcckent.org/`

**Organization:** Jubilee Covenant Ministries (also referred to on-site as *JCC*, *JCC Kent*, *Jubilee Covenant Center*, *Jubilee Covenant Centre*, and *Jubilee Covenant Church*)  
**Primary Domain Audited:** https://jcckent.org/  
**Audit Date:** December 15, 2026  
**Platform Detected:** WordPress + Elementor + ElementsKit + Contact Form 7 + Fluent Forms + WooCommerce + Lifeline Donation + WPCharity "Deeds" theme  
**Audit Method:** Direct HTTP/HTML retrieval of all URLs discovered via `robots.txt`, `sitemap.xml` / `wp-sitemap.xml` (15 child sitemaps), WordPress REST API (`/wp-json/wp/v2/pages` and `/posts`), and recursive internal link crawling. *(Note: Live browser DevTools was unavailable during this run, so client-side JS modals such as the `<lifeline-donation-button>` widget were inspected via static HTML markup rather than interactive click-through.)*

> [!IMPORTANT]
> **Editorial Preservation Notice:** All extracted copy below preserves the exact original wording, spelling, capitalization, and punctuation from `jcckent.org` without rewriting or correction. Errors, placeholders, and conflicts are explicitly flagged for client confirmation.

---

## Table of Contents

1. [Executive Summary & Critical Confirmation Checklist](#1-executive-summary--critical-confirmation-checklist)
2. [Global Site Elements (Header, Navigation & Footer)](#2-global-site-elements-header-navigation--footer)
3. [Consolidated Core Church Information](#3-consolidated-core-church-information)
   - [Vision, Mission, Introduction, History & Beliefs](#31-vision-mission-introduction-history--beliefs)
   - [Pastor & Leadership Directory](#32-pastor--leadership-directory)
   - [Service Times, Addresses, Phone Numbers & Emails](#33-service-times-addresses-phone-numbers--emails)
   - [Ministries Master Matrix](#34-ministries-master-matrix)
   - [Events, Announcements, News & Sermon Resources](#35-events-announcements-news--sermon-resources)
   - [Forms, Prayer Requests, Newsletter & Giving Functionality](#36-forms-prayer-requests-newsletter--giving-functionality)
4. [Page-by-Page Verbatim Content Inventory](#4-page-by-page-verbatim-content-inventory)
   - [4.1 Core & About Pages](#41-core--about-pages)
   - [4.2 Ministry Pages (Primary Nav `/...-ministry/`)](#42-ministry-pages-primary-nav--ministry)
   - [4.3 Ministry Custom Posts (`/prayers/...` — Linked from Homepage)](#43-ministry-custom-posts-prayers---linked-from-homepage)
   - [4.4 Events, Programs & Sermons Pages](#44-events-programs--sermons-pages)
   - [4.5 News, Blog Posts & Media Pages](#45-news-blog-posts--media-pages)
   - [4.6 Giving, Causes & Ticketing Pages](#46-giving-causes--ticketing-pages)
   - [4.7 WooCommerce Shop, Account & Legal/Policy Pages](#47-woocommerce-shop-account--legalpolicy-pages)
   - [4.8 Leftover Theme Demo Custom Post Types (`/ministry/`, `/team/`, `/story/`, `/event/`)](#48-leftover-theme-demo-custom-post-types-ministry-team-story-event)
   - [4.9 Utility, Template, Taxonomy & Date Archive Pages](#49-utility-template-taxonomy--date-archive-pages)
5. [Complete Image & Media Asset Inventory](#5-complete-image--media-asset-inventory)
6. [Outdated, Duplicated, Incomplete & Inaccurate Information Flags](#6-outdated-duplicated-incomplete--inaccurate-information-flags)
7. [Complete List of Inspected vs. Inaccessible URLs](#7-complete-list-of-inspected-vs-inaccessible-urls)

---

## 1. Executive Summary & Critical Confirmation Checklist

The existing `jcckent.org` site contains **118 discovered internal URLs** (111 returning HTTP 200 across 107 unique final URLs + 4 redirects/duplicate endpoints, and 7 returning HTTP 404). A large portion of the live site consists of **empty placeholder pages, copy-pasted ministry descriptions, leftover WPCharity "Deeds" theme demo posts (Lorem Ipsum, fictional London/NY pastors and venues), and broken or staging links**.

### Top Items Requiring Confirmation Before Redesign

| # | Area | Current State on `jcckent.org` | Confirmation Needed |
|---|---|---|---|
| 1 | **Official Church Name** | Uses 5 variations: *Jubilee Covenant Ministries* (most pages), *Jubilee Covenant Center* (`/about-us/`), *Jubilee Covenant Centre* (`/home-2/`), *Jubilee Covenant Church* (`/event/...`), and *JCC*. | Confirm exact official legal/brand name and preferred short name. |
| 2 | **Physical Street Address** | **CONFLICT:** Global footer says **`827 Central Ave N Kent WA - 98032`**, while `/contact/`, `/get-involved/`, and `/events/` say **`835 Central Ave N, Kent WA 98032`**. | Confirm the correct street number (`827` vs. `835` Central Ave N, or suite/building numbers). |
| 3 | **Telephone Number** | Site-wide footer, `/contact/`, and `/get-involved/` list **`+1 2020 17 870`** (only 9 digits after `+1`; invalid US phone format). | Provide the actual 10-digit church phone number. |
| 4 | **Email Address(es)** | Main site uses **`info@jcckent.org`**, while `/event/...` pages list **`info@jubileecovenantministries.org`**. | Confirm primary contact email and whether `jubileecovenantministries.org` is active. |
| 5 | **Sunday Service Times & Weekly Schedule** | **MISSING:** Homepage only says `"Join us every Sunday"` with **no service time**. `/about-us/` lists Home Fellowships `"every week from 7 PM to 8:30 PM"` with **no day of week**. | Provide exact Sunday service time(s), midweek service/prayer times, and Home Fellowship day(s). |
| 6 | **Church History** | **MISSING:** No founding date, church origin story, or historical milestones exist anywhere on the site. | Provide church history/story if desired for the redesigned About section. |
| 7 | **Social Media URLs** | Footer icons (Facebook, YouTube, X/Twitter, Instagram, TikTok) all link to `#` (dead). | Provide live social media profile URLs (and YouTube/livestream channel URL). |
| 8 | **Ministry Descriptions & Leaders** | 6 of 10 primary ministry pages are empty or have wrong copy; 5 of 10 `/prayers/` ministry posts have wrong copy pasted from Women's or Praise & Worship ministries. | Confirm official list of ministries, accurate descriptions, and current leaders for each. |
| 9 | **Hello Gorgeous Woman External Link** | Top nav links to a **SiteGround staging URL**: `http://hellog.enezaits55.sg-host.com/`. Also `/product/` lists tickets at `$150` General / `$180` VIP with dead `#` links. | Confirm whether Hello Gorgeous Woman has a live domain or should live on `jcckent.org`. |
| 10 | **Online Giving & Shop** | Header `GIVE` links to `/cause/support-community-outreach-evangelism/` (generic food pantry/homeless text + `<lifeline-donation-button>`). `/give/` has Spanish Lorem Ipsum. `/shop/` sells 2 Bibles at `$345`/`$300` with jewelry URL slugs (`holy-cross-necklace`, `trinity-girls-locket`). | Confirm actual giving platform/URL (Tithe.ly, Pushpay, Zelle, Stripe, etc.) and whether an online store is actually needed. |
| 11 | **Sermons & Videos** | `/sermons/` lists 6 event names with blank `Sermon By -`. `/videos/` contains 12 copies of Elementor's default placeholder YouTube video (`XHOmBV4js_E`). | Confirm whether sermons/videos are hosted on YouTube, Facebook, or a podcast feed. |
| 12 | **Orphaned Key Pages** | `/meet-our-pastor/` and `/what-we-believe/` have full, real JCC content, but **are NOT linked in the header or footer navigation** (only discoverable via the WooCommerce `/shop/` sidebar widget and sitemap). | Confirm placement in redesigned main navigation. |

---

## 2. Global Site Elements (Header, Navigation & Footer)

### 2.1 Global Header & Main Navigation
Built with ElementsKit header template (`/?elementskit_template=kichwa`). Present on all public pages.

- **Logo Image:** `https://jcckent.org/wp-content/uploads/2025/03/Logos.png` (`alt=""`), links to `https://jcckent.org/`
- **Search Modal:** `#ekit_modal-popup-682df742` (`GET https://jcckent.org/?s=...`, placeholder: `Search...`)
- **Off-canvas Widget Placeholder (hidden desktop/mobile):** Contains leftover ElementsKit default text: `"Edit Content"` / `"Click on the Edit Content button to edit/add the content."`

**Exact Top-Level & Dropdown Navigation Structure:**
- **HOME** → `https://jcckent.org/`
- **ABOUT** → `#` *(non-clickable parent)*
  - Who We Are → `https://jcckent.org/about-us/`
  - Join Jubilee Covenant Ministries → `https://jcckent.org/join-a-church/`
  - Get Involved → `https://jcckent.org/get-involved/`
  - *(Missing from nav: `Meet Our Pastor` and `What We Believe`)*
- **MINISTRIES** → `https://jcckent.org/ministries/`
  - Praise & Worship Ministry → `https://jcckent.org/praise-worship-ministry/` *(empty page)*
  - Intercessory Ministry → `https://jcckent.org/intercessory-ministry/` *(empty page)*
  - Women’s Ministry → `https://jcckent.org/womens-ministry/`
  - Men’s Ministry → `https://jcckent.org/mens-ministry/` *(contains Youth Ministry text!)*
  - JCC Kidz Church → `https://jcckent.org/jcc-kidz-church/`
  - JCC Teens Ministry → `https://jcckent.org/jcc-teens-ministry/`
  - Couples Ministry → `https://jcckent.org/couples-ministry/` *(completely blank page)*
  - Church Keepers → `https://jcckent.org/church-keepers/` *(empty page)*
  - Hospitality → `https://jcckent.org/hospitality/` *(empty page)*
  - Outreach Ministry → `https://jcckent.org/outreach-ministry/` *(empty page)*
- **EVENTS** → `#` *(non-clickable parent)*
  - Hello Gorgeous Woman → `http://hellog.enezaits55.sg-host.com/` *(⚠️ external staging host)*
  - Sound of Abundance → `https://jcckent.org/sound-of-abundance/` *(empty page)*
  - Kidz Fest → `https://jcckent.org/kidz-fest/` *(empty page)*
  - Ladies Cruise → `https://jcckent.org/ladies-cruise/` *(empty page)*
  - Men’s Breakfast → `https://jcckent.org/mens-breakfast/` *(empty page)*
  - Judah Praise → `https://jcckent.org/judah-praise/` *(completely blank page)*
- **MEDIA** → `https://jcckent.org/media-gallery/`
  - Past Events → `https://jcckent.org/past-events/` *(empty page)*
- **GIVE** → `https://jcckent.org/cause/support-community-outreach-evangelism/`
- **CONTACT** → `https://jcckent.org/contact/`

### 2.2 Global Footer (Verbatim)
Appears at the bottom of every page (built as an Elementor footer template, not wrapped in a semantic `<footer>` tag):

> **Intro Blurb:**  
> `Join us in faith and community. Discover our services, events and resources. Together we grow in love, hope and purpose. Connect with us today.`
>
> **Contact Details:**
> - `Telephone : +1 2020 17 870` *(⚠️ invalid 9-digit US number)*
> - `Email : info@jcckent.org`
> - `Address: Jubilee covenant Ministries 827 Central Ave N Kent WA - 98032` *(⚠️ conflicts with `835 Central Ave N` on Contact/Events pages; lowercase "covenant")*
>
> **Social Media Icons (ALL dead `#` links):**
> - Facebook (`#`), Youtube (`#`), X-twitter (`#`), Instagram (`#`), Tiktok (`#`)
>
> **Column: `Prayer Request`**
> - Contact Form 7 (`#wpcf7-f9078-o1`): `Name` (required text), `Email` (required email), `Write Your Words` (optional textarea), Submit button: `Send`
>
> **Column: `Recent Articles`**
> - `Home Fellowship` (`https://jcckent.org/home-fellowship/`) — `March 10, 2025` *(empty post body)*
> - `Join a Department` (`https://jcckent.org/join-a-department/`) — `March 19, 2025` *(empty post body)*
>
> **Copyright Bar:**  
> `©2025 Jubilee Covenant Ministries. All Rights Reserved. Managed by enezaIT Solutions Limited` *(⚠️ outdated year `2025`)*

---

## 3. Consolidated Core Church Information

### 3.1 Vision, Mission, Introduction, History & Beliefs

- **Church Introduction** (from `https://jcckent.org/about-us/`):
  > Welcome to Jubilee Covenant Ministries, where our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All.’ Our community is filled with warm, expressive individuals who believe in the transformative power of God’s Word, exuberant worship, and the strength of authentic connections.
  >
  > As a non-denominational family of believers, we come together from various backgrounds and nationalities, united by our profound mission: to love God and share the life-changing good news of His salvation with everyone. We warmly invite you to embark on this exciting journey of faith with us, where you’ll find unwavering support, heartfelt encouragement, and opportunities to make a meaningful difference in the lives of others.
  >
  > Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!

- **Mission Statement** (from `https://jcckent.org/about-us/`):
  > At Jubilee Covenant Ministries, our guiding principle is encapsulated in the words: “WE LOVE GOD & WE LOVE PEOPLE” Inspired by the Great Commandment, we strive to love the Lord with all our heart, soul, and mind, and to love our neighbors as ourselves. This commitment drives us to fulfill God’s purposes through worship, fellowship, ministry, evangelism, and discipleship.
  >
  > We are dedicated to bringing people into our church family through heartfelt fellowship, building them up through discipleship, and training them to serve God with their unique gifts and talents. Together, we are doers of the Word, not just hearers.

- **Vision** (from `https://jcckent.org/about-us/`):
  > Our vision is rooted in the Great Commission “Go therefore and make disciples of all nations. As we carry out these functions, we express our love for God and for one another. ” We are driven by this call to action:
  > - Evangelism: We exist to REACH people with the love of God.
  > - Fellowship: We exist to CONNECT people with loving relationships.
  > - Discipleship: We exist to help people GROW in their faith.
  > - Ministry: We exist to challenge people to DISCOVER their gifts.
  > - Worship: We exist to help people GLORIFY God with their lives.

- **Short Statement of Faith** (from `https://jcckent.org/about-us/` and `https://jcckent.org/`):
  > We believe in one living and true God, eternally existing in three persons: God the Father, God the Son, and God the Holy Spirit. These three are coequal and are one God.

- **Full Beliefs / Doctrinal Statement:** 14 bullet points on `https://jcckent.org/what-we-believe/` (extracted in full verbatim in [Section 4.1](#what-we-believe)).
- **Church History:** **NOT PRESENT** anywhere on `jcckent.org`. *(Needs confirmation / client input if a history section is planned.)*

### 3.2 Pastor & Leadership Directory

#### Real JCC Leadership Identified on the Site
| Name | Role / Ministry | Source Page(s) | Notes / Confirmation Needed |
|---|---|---|---|
| **Pastor Steve Ndegwa** | Lead Pastor and President of Jubilee Covenant Ministries | `/meet-our-pastor/`, `/` ("Pastor Steve's Desk") | Full 4-paragraph bio on `/meet-our-pastor/` (page is orphaned from top nav). |
| **Pst. Dr. Shiku Ndegwa** | Wife of Pastor Steve; Teacher; Youth & Women's ministry heart; Intercessor | `/meet-our-pastor/` | Mentioned in paragraph 3 of `/meet-our-pastor/`. No standalone bio page. Confirm exact official title. |
| **Min Benny and Joy** | Leaders, JCC Teens Ministry (*Generation Restored*) | `/jcc-teens-ministry/`, `/prayers/jcc-teens-ministry/` *(also erroneously on `/mens-ministry/`)* | Confirm full names, titles, and current status. |
| **Min Joe** | Lead, JCC Kidz Church (*JCC Kidz Ministry*) | `/jcc-kidz-church/`, `/prayers/jcc-kidz-church/` | Confirm full name, title, and current status. |
| **Pastor David Keen** | Lead, Praise & Worship Ministry | `/prayers/praise-worship-ministry/` *(also erroneously on `/prayers/mens-ministry/`)* | Confirm current status and spelling. |
| **Pastor Njoroge** | Lead, Intercessory Ministry | `/prayers/intercessory-ministry/` | Confirm full name, title, and current status. |

#### Fictional / Theme Demo Names Present on Live Site (⚠️ DO NOT MIGRATE)
- **`/team/` CPT (10 pages):** `Bob Smith`, `Bella Anni`, `Charlie John`, `Charlene Sophy`, `H.A Davidson`, `Alina Hallen`, `Julia Jameson` (4 duplicate pages). All list `SENIOR PASTOR`, `WeStand Eaton Square 489, London`, `(800) 123.456.7890`, `https://www.janebirkin.com/`, `jane@partyname.com`, and Lorem Ipsum.
- **`/event/` CPT (3 pages):** `PAUL LAZARIUS`, `Roberto Berry` (`Senior Postor`), `Babette Chauvet` (`Cardinal`), `Saul R. Lopez` (`Event Speaker`).
- **`/home-2/` News author:** `Arnold Filmar`; **`/` News author:** `Nick` *(confirm whether Nick is a real web admin/editor or placeholder)*.

### 3.3 Service Times, Addresses, Phone Numbers & Emails

| Category | Extracted Value (Verbatim) | Where Found | Status / Flag |
|---|---|---|---|
| **Sunday Service** | `Join us every Sunday` *(NO time listed)* | `/`, `/home-2/` | ⚠️ **INCOMPLETE** — exact service time(s) missing. |
| **Home Fellowships** | `every week from 7 PM to 8:30 PM` in `Kent, Renton, Federal Way, Fife-Tacoma, Auburn, Puyallup A & B Areas and Snohomish` | `/about-us/` | ⚠️ **INCOMPLETE** — day(s) of the week not stated. |
| **Address #1** | `Jubilee covenant Ministries 827 Central Ave N Kent WA - 98032` | Global Footer (all 111 pages) | ⚠️ **CONFLICT** with Address #2 (`827` vs. `835`). |
| **Address #2** | `835 Central Ave N, Kent WA 98032` | `/contact/`, `/get-involved/`, `/events/`, `/event/*` | ⚠️ **CONFLICT** with Address #1 (`835` vs. `827`). |
| **Demo Addresses** | `WeStand Eaton Square 489, London`; `49 West 32nd Street, New York`; `Kingston. New York`; `London Eye` Google Map; `Argentina` | `/team/*`, `/event/*` | ⚠️ **INACCURATE** — theme demo leftovers. |
| **Phone #1** | `+1 2020 17 870` | Global Footer, `/contact/`, `/get-involved/` | ⚠️ **INVALID / INCOMPLETE** — only 9 digits after `+1`. |
| **Demo Phones** | `1 212 736-3800`; `(800) 123.456.7890` | `/event/inner-peace-conference/`, `/team/*` | ⚠️ **INACCURATE** — theme demo leftovers. |
| **Email #1** | `info@jcckent.org` | Global Footer, `/contact/`, `/get-involved/` | Confirm active & monitored. |
| **Email #2** | `info@jubileecovenantministries.org` | `/event/inner-peace-conference/`, `/event/youth-worship-services-for-heaven/`, `/event/youth-is-gathering-to-learn-music/` | ⚠️ **NEEDS CONFIRMATION** — alternate domain email. |
| **Demo Emails** | `jane@partyname.com`; `mail@admin.com` (newsletter placeholder) | `/team/*`, `/` | ⚠️ **PLACEHOLDER** — remove. |

### 3.4 Ministries Master Matrix

The site has **three conflicting ministry systems** live simultaneously:
1. **Primary Nav WordPress Pages** (`/...-ministry/` etc.) — 10 pages
2. **Homepage Ministry Cards** linking to **`/prayers/...` CPT** — 10 posts
3. **Leftover Theme Demo CPT** (`/ministry/...`) — 7 Lorem Ipsum posts

| Ministry Name | Primary Nav Page (`/slug/`) | Homepage Card (`/prayers/slug/`) | Listed on `/ministries/`? | Real Description Available? |
|---|---|---|---|---|
| **Women’s Ministry (*Women of Virtue*)** | `/womens-ministry/` — Full real copy | `/prayers/womens-ministry/` — Same real copy + photo | Yes (links to `/womens-ministry/`) | Yes |
| **JCC Kidz Church (*Children’s Ministry*)** | `/jcc-kidz-church/` — Full real copy + `Lead ; Min Joe` | `/prayers/jcc-kidz-church/` — Same real copy + photo | Yes (⚠️ **BROKEN 404** link `/childrens-ministry/`) | Yes |
| **JCC Teens Ministry (*Generation Restored*)** | `/jcc-teens-ministry/` — Full real copy + `Led by Min Benny and Joy` | `/prayers/jcc-teens-ministry/` — Same real copy + photo | Yes (⚠️ **BROKEN 404** link `/youth-ministry/`) | Yes |
| **Praise & Worship Ministry** | `/praise-worship-ministry/` — ⚠️ **EMPTY** (heading only) | `/prayers/praise-worship-ministry/` — Real copy + `LED by Pastor David Keen` + photo | Yes (links to empty `/praise-worship-ministry/`) | Yes (on `/prayers/` & `/ministries/`) |
| **Intercessory Ministry** | `/intercessory-ministry/` — ⚠️ **EMPTY** (heading only) | `/prayers/intercessory-ministry/` — Real copy + `Lead: Pastor Njoroge` + photo | Yes (links to empty `/intercessory-ministry/`) | Yes (on `/prayers/` & `/ministries/`) |
| **Men’s Ministry** | `/mens-ministry/` — ⚠️ **WRONG COPY** (has Teens Ministry / Benny & Joy text!) | `/prayers/mens-ministry/` — ⚠️ **WRONG COPY** (has Praise & Worship / David Keen text!) | **No** | **NO** (missing real text) |
| **Couples Ministry** | `/couples-ministry/` — ⚠️ **COMPLETELY BLANK** | `/prayers/couples-ministry/` — ⚠️ **WRONG COPY** (Women of Virtue text!) | **No** | **NO** (missing real text) |
| **Church Keepers** | `/church-keepers/` — ⚠️ **EMPTY** (heading only) | `/prayers/church-keepers/` — ⚠️ **WRONG COPY** (Women of Virtue text!) | **No** | **NO** (missing real text) |
| **Hospitality** | `/hospitality/` — ⚠️ **EMPTY** (heading only) | `/prayers/hospitality/` — ⚠️ **WRONG COPY** (Women of Virtue text!) | **No** | **NO** (missing real text) |
| **Outreach Ministry** | `/outreach-ministry/` — ⚠️ **EMPTY** (heading only) | `/prayers/outreach-ministry/` — ⚠️ **WRONG COPY** (Women of Virtue text!) | **No** | **NO** (see `/cause/support-community-outreach-evangelism/` to verify if food pantry/clothing drive text is real or theme demo) |

### 3.5 Events, Announcements, News & Sermon Resources

- **JCC Named Annual / Recurring Events Mentioned:**
  1. **Hello Gorgeous Woman** (Nav links to `http://hellog.enezaits55.sg-host.com/`; `/sermon/hello-gorgeous-woman/` says `Coming Soon ....`; Homepage lists date `January 4, 2024` in Upcoming Events and `July 12, 2025` in Latest News; `/product/` shows `Hello Gorgeous TICKETS`: `General at $150 & VIP at $180` with `#` buttons)
  2. **Sound of Abundance** (`/sound-of-abundance/` empty; `/sermon/sound-of-abundance/` says `Loading ...`; `/sound-of-abundance-meeting/` empty post with Lorem Ipsum excerpt; Homepage News says `"Where music, intention, and energy align to unlock your fullest potential."` dated `July 13, 2025`; `/ministries/` dates it `May 1, 2025`)
  3. **Kidz Fest** (also `"Easter Kidz Fest"` & `"Summer Vbs / Talent Show"` on `/jcc-kidz-church/`; `/kidz-fest/` empty; `/sermon/kidz-fest/` says `Coming Soon`; Homepage lists `May 1, 2025` and `July 13, 2025`)
  4. **Ladies Cruise** (also spelled `Lady’s Cruise` on post `/ladys-cruise/`; `/ladies-cruise/` empty; `/sermon/ladies-cruise/` says `Coming Soon ...`; Homepage lists `May 1, 2025`)
  5. **Men’s Breakfast** (`/mens-breakfast/` empty page colliding with blog post of same slug with Lorem Ipsum excerpt; `/sermon/mens-breakfast/` says `Coming Soon ...`; Homepage lists `January 1, 2025`)
  6. **Judah Praise** (`/judah-praise/` completely blank; `/sermon/judah-praise/` says `Coming Soon ...`; `/ministries/` lists `May 1, 2025`)
  7. **Family Day – Summer** (Blog post `/family-day-summer/`, March 9, 2025 — empty body, Lorem Ipsum excerpt)
  8. **Home Fellowship** (Blog post `/home-fellowship/`, March 10, 2025 — empty body, generic excerpt; also featured in footer `Recent Articles`)
- **Theme Demo Events (`/events/` & `/event/*`):** `Inner Peace Conference` (`2025-02-03`), `Youth Worship Services for Heaven` (`2025-05-30`, `02:30 A.M`), `Youth is Gathering To Learn Music` (`2025-06-26`) — all heavily contaminated with WPCharity Deeds demo Lorem Ipsum, NY/London/Argentina locations, and fake prices (`$150`, `$500`, `$789`). **Needs confirmation** whether any of these 3 titles were ever real JCC events.
- **Sermon & Video Resources:** **ZERO real sermon audio, video, notes, or transcripts exist.** `/sermons/` displays the 6 event names above with empty `Sermon By -` labels; `/videos/` embeds 12 copies of Elementor's default placeholder video (`https://www.youtube.com/watch?v=XHOmBV4js_E`).

### 3.6 Forms, Prayer Requests, Newsletter & Giving Functionality

| Form / Feature | Location(s) | Plugin / Technical ID | Exact Fields & Options | Issues / Flags |
|---|---|---|---|---|
| **Prayer Request Form** | Global Footer (all pages) | Contact Form 7 (`#wpcf7-f9078-o1`) | `Name` (text, req), `Email` (email, req), `Write Your Words` (textarea, opt), Submit: `Send` | Confirm recipient email address for prayer submissions. |
| **Newsletter Signup** | Homepage (`/`) & `/home-2/` | `form.mailchimp-form` (`POST`, `action=""`) | `EMAIL` (email, req, placeholder: `mail@admin.com`), Button: `Subscribe` | ⚠️ Empty `action=""` & placeholder `mail@admin.com` — confirm if Mailchimp integration is actually connected/working. |
| **Contact Form** | `/contact/` | Fluent Forms (`#fluentform_3`) | `First Name` (text), `Last Name` (text), `Email` (email, req), `Subject` (text), `Your Message` (textarea, req), Button: `Submit Form` | Functional plugin markup present; confirm notification routing. |
| **Join JCC Form** | `/join-a-church/` | Fluent Forms (`#fluentform_4`) | `First Name`, `Last Name`, `Email` (req), `Phone` (number), `Address Line 1`, `Address Line 2`, `City`, `State`, `Zip Code`, `Country` (251-country select), `How did you hear about us?` (`Search engines...`, `Internet ads.`, `Social media`, `Customer review sites`, `Comparison sites`, `Referral`, `Customer testimonials`, `Other`), `Why are you excited to join us?` (textarea), Button: `Submit Form` | ⚠️ Dropdown uses generic business options ("Customer review sites", "Comparison sites", "Customer testimonials"). |
| **Get Involved Form** | `/get-involved/` | Fluent Forms (`#fluentform_5`) | `First Name`, `Last Name`, `Email` (req), `Mobile` (number, req), `Address`, `City`, `State`, `Zip Code`, `Country` (251-country select), `Get involved (Select all that Applies to you)` (multi-select, req: `New Believer`, `Child Dedication`, `Baptism`, `Join Home Fellowship`, `New Member Classes`, `Sunday School Registration`, `Join a Department`, `Prayer Request`, `Contact Our Office`), `You Message` (textarea, req, placeholder: `Yourr Message`), Button: `Submit Now` | ⚠️ Typos: `You Message`, `Yourr Message`, `Select all that Applies`. Also includes `Prayer Request` option alongside footer form. |
| **Book An Event Form** | `/book-an-event/` (orphaned) | Contact Form 7 (`#wpcf7-f12609-p1293-o1`) | `First Name` (`your-name`, req), `Last Name` (`your-name`, req), `Phone` (`your-phone`, req), `Email Address` (`your-email`, req), `Male` (`your-number`, req), `Female` (`your-number`, req), `Children` (`your-number`, req), `Address` (`your-name`, req), `Message` (`your-message`), Submit: `REQUEST NOW` | ⚠️ **BROKEN FORM FIELDS:** Three fields share `name="your-name"` and three share `name="your-number"` — submissions overwrite each other in CF7! |
| **Online Giving** | `/cause/support-community-outreach-evangelism/` (linked from Header `GIVE`) | Lifeline Donation (`<lifeline-donation-button>`) | Button text: `donate now` (`href="#"`), `contact us` (`/contact/`) | ⚠️ Needs live check / client confirmation of actual payment processor & whether Lifeline Donation modal works. |
| **Site Search** | Global Header modal + `/shop/` + `/story/*` | ElementsKit / WordPress (`GET /?s=`) | Search text input (`name="s"`) | Functional standard WP search. |
| **Account / Login / Shop** | `/my-account/`, `/my-account-2/`, `/shop/`, `/product/*` | WooCommerce + Theme Login | Login, Register, Lost Password, Add to Cart, Product Sorting | ⚠️ Duplicate `/my-account/` & `/my-account-2/`; confirm if accounts/store are used at all. |

---

## 4. Page-by-Page Verbatim Content Inventory

*(Global header and footer are documented in Section 2 and omitted from individual page entries below to avoid repeating boilerplate 111 times.)*

---

### 4.1 Core & About Pages

#### Homepage
- **Source URL:** https://jcckent.org/
- **Page Title:** `Jubilee Covenant Ministries – Official website`
- **In Navigation:** Yes (`HOME`)
- **Verbatim Main Content:**
  - **Hero Section:**
    - `Worship With Us`
    - `Join us every Sunday` *(⚠️ no service time listed)*
  - **Ministries Carousel (10 cards — ALL link to `/prayers/...`, NOT `/...-ministry/`):**
    - `Men’s Ministry` → `Heartbeat of our Congregation` *(⚠️ copied from Praise & Worship; links to `/prayers/mens-ministry/`)*
    - `Outreach Ministry` → `Empowerment & Inspiration.` *(⚠️ copied from Women's; links to `/prayers/outreach-ministry/`)*
    - `Hospitality` → `Empowerment & Inspiration.` *(⚠️ copied from Women's; links to `/prayers/hospitality/`)*
    - `Church Keepers` → `Empowerment & Inspiration.` *(⚠️ copied from Women's; links to `/prayers/church-keepers/`)*
    - `Couples Ministry` → `Empowerment & Inspiration.` *(⚠️ copied from Women's; links to `/prayers/couples-ministry/`)*
    - `Women’s Ministry` → `Empowerment & Inspiration.` *(links to `/prayers/womens-ministry/`)*
    - `JCC Kidz Church` → `Precious gift from the Lord.` *(links to `/prayers/jcc-kidz-church/`)*
    - `Intercessory Ministry` → `Powerful journey of Prayers` *(links to `/prayers/intercessory-ministry/`)*
    - `Praise & Worship…` *(⚠️ truncated)* → `Heartbeat of our Congregation` *(links to `/prayers/praise-worship-ministry/`)*
    - `JCC Teens Ministry` → `Engaging teens in faith &` *(⚠️ truncated mid-sentence; links to `/prayers/jcc-teens-ministry/`)*
  - **Pastor's Welcome (`Pastor Steve's Desk`):**
    > We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries. Whether you’re seeking spiritual growth, meaningful relationships, or a place to belong, look no further—you are home. Come and be a part of our journey as we seek to love God and people together.. Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!? You’re Welcome!
    >
    > *(⚠️ Punctuation errors: `together..`, `thrive!?`)*
  - **Welcome / Mission Call to Action:**
    - `Welcome to Jubilee Covenant Ministries!`
    - Heading: `Reach, Connect, Grow, Discover, Glorify in Action every day`
    - Body: `Jubilee Covenant Ministries, Our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All. ” We are driven by this call to action:` + Link: `Read More` (`https://jcckent.org/about` → redirects to `/about-us/`)
    - Bullet list:
      - `Reach people with the love of God`
      - `Connect you to loving relationships`
      - `Help you grow in faith`
      - `We help you discover your gifts`
      - `Help you gloriify God with their lives.` *(⚠️ typo `gloriify`, pronoun shift `you` → `their`)*
  - **Upcoming Events (`Plan to Attend` / `Upcoming Events`):** *(Links to `/sermon/...` CPT pages)*
    - `Hello Gorgeous Woman` — `January 4, 2024` *(⚠️ outdated 2024 date)*
    - `Men’s Breakfast` — `January 1, 2025` *(⚠️ outdated 2025 date)*
    - `Ladies Cruise` — `May 1, 2025` *(⚠️ outdated 2025 date)*
    - `Kidz Fest` — `May 1, 2025` *(⚠️ outdated 2025 date)*
  - **Latest News (`Latest News`):** *(⚠️ All 3 `Read More` links point back to `https://jcckent.org/`!)*
    - `July 12, 2025` | `By Nick` | **`Hello Gorgeous`**: `You were made to shine — join us for a day full of joy, beauty, and unforgettable moments.` | `Read More` → `/`
    - `July 13, 2025` | `By Nick` | **`Kidz Festival`**: `Join us at the Kids Festival — a day full of fun, laughter, and adventure for the whole family!` | `Read More` → `/`
    - `July 13, 2025` | `By Nick` | **`Sounds of Abundance`**: `Where music, intention, and energy align to unlock your fullest potential.` | `Read More` → `/` *(⚠️ note plural "Sounds" vs. singular "Sound" elsewhere)*
  - **3 Feature Cards:**
    - `Get Involved` (links to `/get-involved/`): `To foster connection and growth, we host exciting home fellowships at various locations every week.`
    - `Vision` (links to `/about-us/`): `Our vision is rooted in the Great Commission “Go therefore and make disciples of all nations.` *(⚠️ missing closing quote)*
    - `Statement of Faith` (links to `/about-us/` — not `/what-we-believe/`): `We believe in one living and true God, eternally existing in three persons: God the Father, the Son & the Holy Spirit.`
  - **Newsletter Section:**
    - Heading: `Subscribe Our Newsletter`
    - Subtext: `Join our subscribers list to get the recent Jcc news.`
    - Form: Email input (`placeholder="mail@admin.com"`), Button: `Subscribe`
- **Images Used (Main):** `Main-BG.jpg` (hero), `JCC-1.jpg` through `JCC-6.jpg`, 10 ministry card thumbnails (`Men`, `Outreach`, `Hosp`, `Church-Keepers`, `Couples`, `Women`, `children-1`, `Prayers`, `Worship`, `Youth` `-379x204_c.jpg`), `Steve-1h.jpg`, `Steve-1.jpg`, 4 gallery/ministry images (`Youth`, `Prayers`, `Women`, `Worship` `-460x490.jpg` linking to full-size originals), `sliop5-319x447_c.jpg`, `slop55-319x447_c.jpg`, `sliop55-319x447_c.jpg`.

---

#### Home (Duplicate / Older Draft)
- **Source URL:** https://jcckent.org/home-2/
- **Page Title:** `Home – Jubilee Covenant Ministries`
- **In Navigation:** No (orphaned, indexed in sitemap & `/shop/` sidebar)
- **Key Differences vs. `/`:**
  - Calls the church **`Jubilee Covenant Centre`** (British spelling) instead of `Jubilee Covenant Ministries`.
  - Uses hero image `JCC-01.jpg` and pastor photo `Steve-1g.jpg` instead of `Main-BG.jpg` / `Steve-1h.jpg`.
  - `Plan to Attend` section is empty.
  - `Latest News` contains leftover theme demo posts (`July 12, 2024` & `July 13, 2024`, `By Arnold Filmar`, `"How To Enjoy A Treasure That Lasts Forever"`, `"Cherishing Treasures That Stand the Test of Time"` x2, body: `"Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus."`).
- **Flag:** ⚠️ **DUPLICATE / OUTDATED** — delete or redirect in redesign.

---

#### About Us (`Who We Are`)
- **Source URL:** https://jcckent.org/about-us/ *(also `https://jcckent.org/about` redirects here)*
- **Page Title:** `About Us – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`ABOUT -> Who We Are`)
- **Verbatim Main Content:**
  - Heading: `Jubilee Covenant Ministries`
    > Welcome to Jubilee Covenant Ministries, where our heartbeat is simple: We love God, and we love people! Here, we celebrate a vibrant tapestry of diversity, uniting individuals from all races, ethnicities, and ages in our mission to create a true ‘Home For All.’ Our community is filled with warm, expressive individuals who believe in the transformative power of God’s Word, exuberant worship, and the strength of authentic connections.
    >
    > As a non-denominational family of believers, we come together from various backgrounds and nationalities, united by our profound mission: to love God and share the life-changing good news of His salvation with everyone. We warmly invite you to embark on this exciting journey of faith with us, where you’ll find unwavering support, heartfelt encouragement, and opportunities to make a meaningful difference in the lives of others.
    >
    > Discover a place where you can grow spiritually, connect with compassionate individuals, and experience the joy of worship. At Jubilee Covenant Ministries, you’re not just a guest; you’re family! Come and be a part of our community—where love, faith, and connection thrive!
  - Heading: `Mission Statement`
    > At Jubilee Covenant Ministries, our guiding principle is encapsulated in the words: “WE LOVE GOD & WE LOVE PEOPLE” Inspired by the Great Commandment, we strive to love the Lord with all our heart, soul, and mind, and to love our neighbors as ourselves. This commitment drives us to fulfill God’s purposes through worship, fellowship, ministry, evangelism, and discipleship.
    >
    > We are dedicated to bringing people into our church family through heartfelt fellowship, building them up through discipleship, and training them to serve God with their unique gifts and talents. Together, we are doers of the Word, not just hearers.
  - Subheading: `Join Jubilee Covenant Center` *(⚠️ inconsistent church name)*
  - Heading: `Explore Our Church Ministries`
    > We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries. Whether you're seeking spiritual growth, meaningful relationships, or a place to belong, look no further—you are home. Come and be a part of our journey as we seek to love God and people together!
    - Link: `Join Jubilee Covenant Ministries Today` → `https://jcckent.org/join-a-church/`
  - Heading: `Vision`
    > Our vision is rooted in the Great Commission “Go therefore and make disciples of all nations. As we carry out these functions, we express our love for God and for one another. ” We are driven by this call to action:
    - `Evangelism: We exist to REACH people with the love of God.`
    - `Fellowship: We exist to CONNECT people with loving relationships.`
    - `Discipleship: We exist to help people GROW in their faith.`
    - `Ministry: We exist to challenge people to DISCOVER their gifts.`
    - `Worship: We exist to help people GLORIFY God with their lives.`
  - Heading: `Statement of Faith`
    > We believe in one living and true God, eternally existing in three persons: God the Father, God the Son, and God the Holy Spirit. These three are coequal and are one God.
  - Heading: `Get Involved`
    > To foster connection and growth, we host exciting home fellowships at various locations every week from 7 PM to 8:30 PM. Join us in one of the following areas: Kent, Renton, Federal Way, Fife-Tacoma, Auburn, Puyallup A & B Areas and Snohomish
    - CTA Link: `GET INVOLVED TODAY` → `https://jcckent.org/get-involved/`
- **Images Used (Main):** `Youth-460x490.jpg`, `Prayers-460x490.jpg`, `Women-460x490.jpg`, `Worship-460x490.jpg` (linking to full-size originals), `Picture-34.jpg`.

---

#### Meet Our Pastor
- **Source URL:** https://jcckent.org/meet-our-pastor/
- **Page Title:** `Meet Our Pastor – Jubilee Covenant Ministries`
- **In Navigation:** **NO** *(⚠️ ORPHANED from main navigation; only linked from `/shop/` sidebar widget & sitemap)*
- **Verbatim Main Content:**
  - Heading: `Meet Our Pastor`
    > When the name “Pastor Steve Ndegwa” comes up, a heartfelt sentiment resonates among all who know him: “Pastor loves people.” His warm, inviting smile and genuine concern for everyone he encounters—regardless of age, race, gender, or social status—truly set him apart. With a remarkable ability to connect with individuals from all walks of life, Pastor Steve ensures that no one ever feels overlooked. His attentiveness, whether speaking to the young or the elderly, is felt by all around him. People often remark, “Pastor has a big heart,” and it’s clear that his compassion and care create an environment where everyone feels valued and embraced.
    >
    > Recognized as a dynamic preacher and a passionate, practical teacher of the Word of God, Pastor Steve’s impactful ministry has made him over the years a sought-after speaker at numerous national and international Christian conventions. His prophetic gifting and profound insights into Scripture captivate audiences, leading to transformative experiences that change lives around the globe. Many have witnessed incredible moves of the Holy Spirit during his ministrations, highlighted by miraculous healings, deliverances, and salvations. Countless individuals have experienced financial breakthroughs and restoration, igniting a renewed commitment to serving God through the biblical principles he passionately imparts.
    >
    > Pastor Steve is fortunate to share his life and ministry with his wife, Pst. Dr. Shiku Ndegwa, a powerful teacher in her own right and an invaluable source of support. Her messages resonate deeply, presenting God’s Word with clarity and practicality. With a heart for the youth and women, she is dedicated to nurturing young people's faith and helping them realize their God-given potential in their careers. As a fervent intercessor, she is deeply passionate about prayer. Together, Pastor Steve and Pst. Dr. Shiku embody a profound commitment to their ministry and the body of Christ, reflecting their genuine love for people. They are proud parents of three amazing boys who actively serve alongside them.
    >
    > As the lead pastor and president of Jubilee Covenant Ministries, Pastor Steve holds an impressive array of academic qualifications, including degrees in Biblical Studies, Cross Cultural Studies, and an associate degree in Theological Studies, all acquired in California, along with an associate degree in ministry leadership and executive management from Regent University. His ministry journey began at the tender age of 12, and he has served in various capacities before stepping into his role as senior pastor. With a heart overflowing with compassion and a passion for the Gospel, Pastor Steve Ndegwa continues to make a profound impact in the lives of many, inviting all to experience the boundless love and grace of Christ.
- **Images Used (Main):** `Picture-2-839x1024.jpg` (full size: `Picture-2.jpg`, `alt=""`).

---

#### What We Believe
- **Source URL:** https://jcckent.org/what-we-believe/
- **Page Title:** `What We Believe – Jubilee Covenant Ministries`
- **In Navigation:** **NO** *(⚠️ ORPHANED from main navigation; only linked from `/shop/` sidebar widget & sitemap)*
- **Verbatim Main Content:**
  - Heading: `What We Believe`
  - Subheading: `Our beliefs are the foundation of our faith and community:`
    - `We believe that the 66 books of the Old and New Testaments combined constitute the Holy Bible. We believe in the Bible as God’s only inspired, inerrant and authoritative revelation of Himself to man in written form. It is accurate, authoritative and applicable to our everyday lives and the supreme source of truth for Christian beliefs and living. (Psalm 19:7; II Timothy 3:16-17)`
    - `We believe in the deity of the Lord Jesus Christ (John 1:1), His virgin birth (Matthew 1:18) , His sinless life (II Corinthians 5:21) , His miracles (Acts 10:38), His death on the cross as the perfect sacrifice for the sins of all men (I John 2:2) , His bodily resurrection from the dead (Luke 24:39) , His ascension to Heaven at the right hand of God as our Intercessor (Hebrews 4:14), His personal return to escort believers into heaven and eternal life (I Thessalonians 4:16-18), and finally to establish the kingdom of God upon the earth (Revelation 20:6).`
    - `We believe that mankind was created in God’s image (Genesis 1:27), but because of Adam’s fall to sin, man is born with a corrupt nature that separates him from God. We believe that all have sinned and fallen short of the mark of God’s glory and therefore need salvation (Romans 3:23).`
    - `We believe that man can only be saved by the new birth that comes from faith in Jesus Christ. This is the only means of receiving eternal life. This is a gift from God and cannot be earned. Eternal life begins the moment one receives Jesus Christ into his life as Savior. (Romans 10:9-10; Ephesians 2:8-9)`
    - `We believe in the process of spiritual development (sanctification) in a believer’s life by the Holy Spirit. This work is both instantaneous and progressive. It begins the moment a person is saved and continues throughout life. This progression involves daily dying to sin and living righteously (Romans 6:1-23) , finds expression in a holy life (Hebrews 12:24) , and will find its culmination at the return of Christ (I John 3:2) . Holiness is God’s standard of living for His people.` *(⚠️ Note: Scripture reference `Hebrews 12:24` may be intended as `Hebrews 12:14` — flag for pastoral confirmation.)*
    - `We believe in the baptism of the Holy Spirit as an endowment of power for all believers (Acts 2:4, 38-39; 10:44-46; 19:1-6; Ephesians 5:18). This baptism results in a deeper expression of spiritual fruit (Galatians 5:22-23) , a greater growth in Christ-likeness (II Corinthians 3:18) , a genuine manifestation of spiritual gifts including faith, miracles, speaking in other tongues as the Spirit gives the utterance, wisdom, and divine healings (I Corinthians 12:1-11). These gifts are meant to glorify God and to be exercised in love.`
    - `We believe that the Lord Jesus Christ has committed two ordinances to the local church: water baptism and the Lord’s Supper. We believe that Christian baptism is the immersion of a believer in water into the name of the triune God.`
    - `We believe that baptism signifies and symbolizes Christian life begun. We believe that the Lord’s Supper was instituted by Christ for commemoration of His death and signifies Christian life continued. We believe that these two ordinances should be observed and administered until the return of the Lord Jesus Christ. (Matthew 28:19; Acts 10:47–48; Romans 6:4.)`
    - `We believe in the local church, consisting of a company of believers in Jesus Christ who have a credible profession of faith and have associated for worship, work, and fellowship.`
    - `We believe that the calling of the church is to be the very presence of Christ in the midst of the world, standing as a testimony of His life and character. We believe that the testimony of Christ’s life is seen most fully in the corporate expression of His life that is the church, and that when God calls people unto life with Himself He necessarily calls them into fellowship with other believers as well. (Ephesians 1:22–23; Ephesians 5:25–27; I Corinthians 12:12–14.)`
    - `We believe God is Love and He loves all people. It is His desire to reach out to those who are poor, oppressed, widowed or orphaned, and to heal the brokenhearted. (Psalm 68:5,6; 1 John 4:16)`
    - `We believe the church has been given the Great Commission by Jesus Christ to seek and save all who are lost in their sin. We believe “The Church” is the body of Christ and consists of the people who, throughout time, have accepted Jesus Christ as their Lord and Savior regardless of religious denomination.`
    - `We believe in the resurrection from the dead: first, the righteous unto eternal life and second, the ungodly unto eternal damnation (John 5:28-29; Revelation 20:4-6;11-15).`
    - `We believe in divine healing as been active in the lives of people today through Jesus, who is the Healer. Healing includes physical, mental, emotional and spiritual restoration. (Luke 9:11; Matthew 9:35; Acts 10:38; Matthew 10:1)` *(⚠️ grammar: `as been active`)*
    - `We believe as the Bible describes hell is a real place. It is a place of suffering and a place of permanent separation from God for those who die without accepting Christ. God’s desire is that no one be separated from Him for eternity, which is why He sent His Son, Jesus Christ, to earth. (Hebrews 9:27; Revelation 20:12-15; John 3:16-18)`
    - `Jesus will return and take all those who have accepted Him as Savior to be with Him for eternity. (Acts 1:11; 1 Thessalonians 4:13-17; Hebrews 9:28)`
- **Images Used (Main):** None.

---

#### Join JCC (`Join Jubilee Covenant Ministries`)
- **Source URL:** https://jcckent.org/join-a-church/
- **Page Title:** `Join JCC – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`ABOUT -> Join Jubilee Covenant Ministries`)
- **Verbatim Main Content:**
  - Heading: `Jubilee Covenant Ministries` *(⚠️ **EXTERNAL DEMO LINK:** Heading links to `https://deeds.wpcharity.com/prayer-request/`!)*
  - Intro paragraph:
    > We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries. Whether you're seeking spiritual growth, meaningful relationships, or a place to belong, look no further—you are home. Come and be a part of our journey as we seek to love God and people together!
  - Form Heading: `Join us` — Fluent Forms `#fluentform_4` (fields listed in Section 3.6; submit button: `Submit Form`).
- **Images Used (Main):** None.

---

#### Get Involved
- **Source URL:** https://jcckent.org/get-involved/
- **Page Title:** `Get Involved – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`ABOUT -> Get Involved`)
- **Verbatim Main Content:**
  - Heading: `Get Involved`
  - Form Heading: `Get Involved` — Fluent Forms `#fluentform_5` (fields listed in Section 3.6; multi-select options: `New Believer`, `Child Dedication`, `Baptism`, `Join Home Fellowship`, `New Member Classes`, `Sunday School Registration`, `Join a Department`, `Prayer Request`, `Contact Our Office`; submit button: `Submit Now`).
  - Contact Info Strip:
    - `835 Central Ave N, Kent WA 98032` *(⚠️ conflicts with `827 Central Ave N` in footer directly below)*
    - `info@jcckent.org`
    - `+1 2020 17 870` *(⚠️ invalid 9-digit phone)*
- **Images Used (Main):** None.

---

#### Contact
- **Source URL:** https://jcckent.org/contact/
- **Page Title:** `Contact – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`CONTACT`)
- **Verbatim Main Content:**
  - Heading: `Contact`
  - Form Heading: `Contact Form` — Fluent Forms `#fluentform_3` (`First Name`, `Last Name`, `Email`, `Subject`, `Your Message`, Button: `Submit Form`).
  - Contact Info Strip:
    - `835 Central Ave N, Kent WA 98032` *(⚠️ conflicts with `827 Central Ave N` in footer directly below)*
    - `info@jcckent.org`
    - `+1 2020 17 870` *(⚠️ invalid 9-digit phone)*
- **Images Used (Main):** None (no embedded Google Map on `/contact/`).

---

### 4.2 Ministry Pages (Primary Nav `/...-ministry/`)

#### Ministries (Hub Page)
- **Source URL:** https://jcckent.org/ministries/
- **Page Title:** `Ministries – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`MINISTRIES`)
- **Verbatim Main Content:**
  - Heading: `Ministries`
  - **`Women’s Ministry`** (links to `/womens-ministry/`):
    > Step into a world of empowerment and inspiration with the Women of Virtue ministry, where wisdom and strength flourish, inspired by the remarkable biblical figure Deborah. Our mission is to uplift women, encouraging them to embrace their God-given potential by proclaiming His Word and living as doers of His will. Join us for regular gatherings filled with fellowship, enriching Bible studies, and transformative workshops that promote spiritual growth, mentorship, and community service.
  - **`Children’s Ministry`** (⚠️ links to **404** `https://jcckent.org/childrens-ministry/` instead of `/jcc-kidz-church/`):
    > At JCC, we whole heartedly believe that children are a precious gift from the Lord, and our Children’s Ministry is passionately dedicated to nurturing their spiritual growth in a safe and welcoming environment. Here, kids can embark on a journey of faith through engaging, age-appropriate lessons and exciting activities. With captivating storytelling, interactive crafts, and fun games, we teach Biblical principles that encourage children to build a personal relationship with God.
  - **`Intercessory Ministry`** (links to empty `/intercessory-ministry/`):
    > Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing.
    >
    > Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey.
  - **`Praise & Worship Ministry`** (links to empty `/praise-worship-ministry/`):
    > Experience the heartbeat of our congregation through the Praise & Worship Ministry at JCC! Our talented musicians and vocalists lead vibrant worship experiences that draw you closer to God.
    >
    > We prioritize joyous praise and heartfelt worship, recognizing it as a vital expression of our faith. With a diverse repertoire of songs, we aim to create an atmosphere where individuals can encounter God’s love and grace, deepening their spiritual connection. Join us as we lift our voices in worship and usher in the presence of the Holy Spirit!
  - **`Youth Ministry`** (⚠️ links to **404** `https://jcckent.org/youth-ministry/` instead of `/jcc-teens-ministry/`):
    > Welcome to Generation Restored, JCC’s Youth Ministry, where we are committed to guiding youth and young adults on their faith journeys in an ever-changing world. Our engaging events, volunteer opportunities, and career development workshops empower young people to grow spiritually, socially, and personally. We provide a safe space for youth to connect with peers, share the gospel through exciting activities, and exchange inspiring ideas. Join us in equipping the next generation to become leaders in their communities and passionate advocates for Christ!
  - **Bottom Events Strip (links to `/sermon/...` CPT):**
    - `Sound of Abundance` (`May 1, 2025`), `Ladies Cruise` (`May 1, 2025`), `Judah Praise` (`May 1, 2025`), `Hello Gorgeous Woman` (`January 4, 2024`).
- **Images Used (Main):** Elementor thumbs for `Women`, `Children`, `Prayers`, `Worship`, `Youth`; event thumbs `Sliop-319x447_c.jpg`, `slop55-319x447_c.jpg`, `sliop5-319x447_c.jpg`.
- **Flags:** ⚠️ Only shows 5 of 10 ministries (omits Men's, Couples, Church Keepers, Hospitality, Outreach); 2 links are 404; 2 link to empty pages.

#### Women’s Ministry
- **Source URL:** https://jcckent.org/womens-ministry/
- **Page Title:** `Women’s Ministry – Jubilee Covenant Ministries`
- **Verbatim Main Content:**
  - Heading: `Women’s Ministry` / `Women's Ministry - Women of Virtue`
    > Step into a world of empowerment and inspiration with the Women of Virtue ministry, where wisdom and strength flourish, inspired by the remarkable biblical figure Deborah. Our mission is to uplift women, encouraging them to embrace their God-given potential by proclaiming His Word and living as doers of His will. Join us for regular gatherings filled with fellowship, enriching Bible studies, and transformative workshops that promote spiritual growth, mentorship, and community service.
    >
    > Through our outreach programs, we nurture and support one another on our faith journeys, creating a vibrant environment where women can thrive both spiritually and personally. Come be part of a sisterhood that celebrates and cultivates the beauty of faith!
- **Images Used (Main):** None.

#### JCC Teens Ministry
- **Source URL:** https://jcckent.org/jcc-teens-ministry/
- **Page Title:** `JCC Teens Ministry – Jubilee Covenant Ministries`
- **Verbatim Main Content:**
  - Heading: `Led by Min Benny and Joy` *(⚠️ no main "JCC Teens Ministry" page heading)*
    > Welcome to Generation Restored, JCC’s Youth Ministry, where we are committed to guiding youth and young adults on their faith journeys in an ever-changing world. Our engaging events, volunteer opportunities, and career development workshops empower young people to grow spiritually, socially, and personally. We provide a safe space for youth to connect with peers, share the gospel through exciting activities, and exchange inspiring ideas. Join us in equipping the next generation to become leaders in their communities and passionate advocates for Christ!
    >
    > Each of these ministries and many others reflects our unwavering dedication to discipleship, community, and the transformative power of God’s love. We invite you to join us, connect with others, and discover the incredible journey of faith that awaits you at JCC!
- **Images Used (Main):** None.

#### JCC Kidz Church
- **Source URL:** https://jcckent.org/jcc-kidz-church/
- **Page Title:** `JCC Kidz Church – Jubilee Covenant Ministries`
- **Verbatim Main Content:**
  - Heading: `JCC Kidz Church`
    > At JCC, we wholeheartedly believe that children are a precious gift from the Lord, and our Children’s Ministry is passionately dedicated to nurturing their spiritual growth in a safe and welcoming environment. Here, kids can embark on a journey of faith through engaging, age-appropriate lessons and exciting activities. With captivating storytelling, interactive crafts, and fun games, we teach Biblical principles that encourage children to build a personal relationship with God.
    >
    > Our enthusiastic volunteers are committed to sharing the love of Christ and instilling lifelong values in each child. We invite you to bring your little ones to a place where they can learn, grow, and experience the joy of faith! By partnering with parents, we help children discover their passion for God in an exciting and nurturing learning environment filled with interactive lessons based on biblical truth, praise, worship, games, activities, and small groups.
    >
    > **Our Values:**
    >
    > **Safe:** Your child’s safety is our top priority, ensuring a secure environment for exploration and growth.
    >
    > **Fun:** Getting to know God should be an exciting adventure! We make learning about Jesus enjoyable, so children look forward to coming back each week.
    >
    > **Friends:** Building friendships with peers who share the same beliefs is an incredible experience, fostering a sense of community and belonging.
    >
    > **Partner with Parents: JCC Kidz:**
    >
    > Lead ; Min Joe
    >
    > – We believe that two influences in your child’s life are better than one. While we spend approximately 40 hours a year with your child in our Children’s Ministry, you have about 3,000 hours a year with them at home. Together, the Church and the family can truly demonstrate the heart of Christ.
    >
    > We welcome You and your child at JCC Kidz Ministry, where faith comes alive and every child is valued!
    >
    > Our Main Events: Easter Kidz Fest and Summer Vbs / Talent Show.
- **Images Used (Main):** None.

#### Men’s Ministry (⚠️ WRONG COPY)
- **Source URL:** https://jcckent.org/mens-ministry/
- **Page Title:** `Men’s Ministry – Jubilee Covenant Ministries`
- **Verbatim Main Content:**
  - Heading: `Men’s Ministry`
  - Subheading & Body: **IDENTICAL COPY-PASTE OF JCC TEENS MINISTRY** (`Led by Min Benny and Joy`, `Welcome to Generation Restored, JCC’s Youth Ministry...`).
- **Flag:** ⚠️ **INACCURATE / COPY-PASTE ERROR** — zero actual Men's Ministry content exists on the site.

#### Empty Primary Nav Ministry Pages (6 Pages)
| Page Title | Source URL | Actual Main Content Found | Flag |
|---|---|---|---|
| **Praise & Worship Ministry** | https://jcckent.org/praise-worship-ministry/ | Heading `Praise & Worship Ministry` only — body empty | ⚠️ **EMPTY** (real content sits at `/prayers/praise-worship-ministry/`) |
| **Intercessory Ministry** | https://jcckent.org/intercessory-ministry/ | Heading `Intercessory Ministry` only — body empty | ⚠️ **EMPTY** (real content sits at `/prayers/intercessory-ministry/`) |
| **Couples Ministry** | https://jcckent.org/couples-ministry/ | Completely blank (no heading, no body) | ⚠️ **EMPTY** |
| **Church Keepers** | https://jcckent.org/church-keepers/ | Heading `Church Keepers` only — body empty | ⚠️ **EMPTY** |
| **Hospitality** | https://jcckent.org/hospitality/ | Heading `Hospitality` only — body empty | ⚠️ **EMPTY** |
| **Outreach Ministry** | https://jcckent.org/outreach-ministry/ | Heading `Outreach Ministry` only — body empty | ⚠️ **EMPTY** |

---

### 4.3 Ministry Custom Posts (`/prayers/...` — Linked from Homepage)

The site reuses the theme's `prayers` custom post type to power the Homepage ministry carousel. **All 10 posts have broken date-archive links** (`2024/06/10/`, `2024/09/20/`, `2025/04/29/` return **HTTP 404**).

| Source URL | Featured Image | Verbatim Body Summary / Unique Content | Status / Flag |
|---|---|---|---|
| https://jcckent.org/prayers/praise-worship-ministry/ | `Worship-1170x460_c.jpg` | **`LED by Pastor David Keen`** + `Experience the heartbeat of our congregation through the Praise & Worship Ministry at JCC! Our talented musicians and vocalists lead vibrant worship experiences that draw you closer to God. We prioritize joyous praise and heartfelt worship, recognizing it as a vital expression of our faith. With a diverse repertoire of songs, we aim to create an atmosphere where individuals can encounter God’s love and grace, deepening their spiritual connection. Join us as we lift our voices in worship and usher in the presence of the Holy Spirit!` | **ONLY location with Pastor David Keen credit.** Duplicate of `/ministries/` blurb. |
| https://jcckent.org/prayers/intercessory-ministry/ | `Prayers-1170x460_c.jpg` | **`Lead: Pastor Njoroge`** + `Join us in the powerful journey of prayer with our Intercessory Ministry, devoted to fulfilling the biblical call to pray without ceasing. Our dedicated team meets regularly to intercede for the needs of our church, community, and the world at large. We believe that prayer transforms lives and fills the atmosphere with God’s presence, creating an open space for His will to be fulfilled. Participate in our prayer meetings, enrich your personal prayer life, and access resources designed to equip you on your own prayer journey. Together, we foster a vibrant culture of prayer that strengthens our community and impacts lives profoundly.` | **ONLY location with Pastor Njoroge credit & final sentence.** |
| https://jcckent.org/prayers/jcc-teens-ministry/ | `Youth-1170x460_c.jpg` | Same verbatim text as `/jcc-teens-ministry/` (`Led by Min Benny and Joy`, *Generation Restored*). | Duplicate of `/jcc-teens-ministry/`. |
| https://jcckent.org/prayers/jcc-kidz-church/ | `children-1-1170x460_c.jpg` | Same verbatim text as `/jcc-kidz-church/` (`Lead ; Min Joe`, Safe/Fun/Friends/Partner with Parents). | Duplicate of `/jcc-kidz-church/`. |
| https://jcckent.org/prayers/womens-ministry/ | `Women-1170x460_c.jpg` | Same verbatim text as `/womens-ministry/` (*Women of Virtue*). | Duplicate of `/womens-ministry/`. |
| https://jcckent.org/prayers/couples-ministry/ | `Couples-1170x460_c.jpg` | Contains verbatim **Women’s Ministry – Women of Virtue** text! | ⚠️ **WRONG COPY** (copy-pasted Women's Ministry) |
| https://jcckent.org/prayers/church-keepers/ | `Church-Keepers-1170x460_c.jpg` | Contains verbatim **Women’s Ministry – Women of Virtue** text! | ⚠️ **WRONG COPY** (copy-pasted Women's Ministry) |
| https://jcckent.org/prayers/hospitality/ | `Hosp-1170x460_c.jpg` | Contains verbatim **Women’s Ministry – Women of Virtue** text! | ⚠️ **WRONG COPY** (copy-pasted Women's Ministry) |
| https://jcckent.org/prayers/outreach-ministry/ | `Outreach-1170x460_c.jpg` | Contains verbatim **Women’s Ministry – Women of Virtue** text! | ⚠️ **WRONG COPY** (copy-pasted Women's Ministry) |
| https://jcckent.org/prayers/mens-ministry/ | `Men-1170x460_c.jpg` | Contains verbatim **Praise & Worship Ministry (`LED by Pastor David Keen`)** text! | ⚠️ **WRONG COPY** (copy-pasted Praise & Worship) |

---

### 4.4 Events, Programs & Sermons Pages

#### Events Directory (Orphaned)
- **Source URL:** https://jcckent.org/events/
- **Page Title:** `Events – Jubilee Covenant Ministries`
- **In Navigation:** No (only linked from `/shop/` sidebar & sitemap)
- **Verbatim Main Content:** Lists 3 countdown cards linking to `/event/...` CPT posts:
  1. `Youth Worship Services for Heaven` — `2025-05-30` | `02:30 A.M` | `835 Central Ave N, Kent WA 98032` *(⚠️ 2:30 AM & theme demo post)*
  2. `Inner Peace Conference` — `2025-02-03` | `10:30 A.M` | `835 Central Ave N, Kent WA 98032`
  3. `Youth is Gathering To Learn Music` — `2025-06-26` | `10:00 A.M` | `835 Central Ave N, Kent WA 98032`
- **Images Used (Main):** `sliop5-409x256_c.jpg`.

#### Empty Event / Program Pages (In Main Nav `EVENTS` & `MEDIA` Dropdowns)
| Page Title | Source URL | Actual Main Content | Flag |
|---|---|---|---|
| **Sound of Abundance** | https://jcckent.org/sound-of-abundance/ | Heading `Sound of Abundance` only | ⚠️ **EMPTY** |
| **Kidz Fest** | https://jcckent.org/kidz-fest/ | Heading `Kidz Fest` only | ⚠️ **EMPTY** |
| **Ladies Cruise** | https://jcckent.org/ladies-cruise/ | Heading `Ladies Cruise` only | ⚠️ **EMPTY** |
| **Judah Praise** | https://jcckent.org/judah-praise/ | Completely blank (no heading, no body) | ⚠️ **EMPTY** |
| **Men’s Breakfast** | https://jcckent.org/mens-breakfast/ | Heading `Men's Breakfast` only *(also permalink-collides with WP post of same slug!)* | ⚠️ **EMPTY / URL COLLISION** |
| **Past Events** | https://jcckent.org/past-events/ | Heading `Past Events` only | ⚠️ **EMPTY** |
| **Book An Event** | https://jcckent.org/book-an-event/ | Heading `Book An Event`, Subheading `How many friends will you bring along?`, plus broken CF7 form (`#wpcf7-f12609-p1293-o1`) | ⚠️ **ORPHANED & BROKEN FORM** |

#### Sermons Hub & `/sermon/...` Custom Posts (Misused for Events)
- **Hub Page:** https://jcckent.org/sermons/ (Orphaned — not in main nav)
  - Breadcrumb: `Church / Sermons`
  - Lists 6 cards (all have blank `Sermon By -` and link to `/sermon/...`): `Judah Praise`, `Sound of Abundance`, `Kidz Fest`, `Ladies Cruise`, `Men’s Breakfast`, `Hello Gorgeous Woman`.
  - Images: `slop55-370x293_c.jpg`, `Sliop-370x293_c.jpg`, `sliop55-370x293_c.jpg`, `sliop5-370x293_c.jpg`.
- **Individual `/sermon/...` Pages (6 pages — ALL incomplete placeholders):**
  - https://jcckent.org/sermon/ladies-cruise/ → `Ladies Cruise` / `Coming Soon ...` + empty share links
  - https://jcckent.org/sermon/kidz-fest/ → `Kidz Fest` / `Time : - To -` / `Location :` / `Coming Soon` + hotlinked `deeds.wpcharity.com/.../pastor-info-1.jpg`
  - https://jcckent.org/sermon/sound-of-abundance/ → `Sound of Abundance` / `Time : - To -` / `Location :` / `Loading ...` + hotlinked `pastor-info-1.jpg`
  - https://jcckent.org/sermon/hello-gorgeous-woman/ → `Hello Gorgeous Woman` / `Time : - To -` / `Location :` / `Coming Soon ....` + hotlinked `pastor-info-1.jpg`
  - https://jcckent.org/sermon/mens-breakfast/ → `Men’s Breakfast` / `Coming Soon ...` + empty share links
  - https://jcckent.org/sermon/judah-praise/ → `Judah Praise` / `Coming Soon ...` + empty share links

#### Videos Page (Orphaned)
- **Source URL:** https://jcckent.org/videos/
- **Page Title:** `Videos – Jubilee Covenant Ministries`
- **Verbatim Main Content:** Breadcrumb `Church / Videos`, Heading `Sermons Videos`.
- **Embedded Videos:** **12 Elementor video widgets**, ALL pointing to the Elementor default placeholder video `https://www.youtube.com/watch?v=XHOmBV4js_E` and 12 hotlinked placeholder thumbnails on `deeds.wpcharity.com`.
- **Flag:** ⚠️ **100% PLACEHOLDER** — zero real JCC videos.

---

### 4.5 News, Blog Posts & Media Pages

#### Media & Gallery
- **Source URL:** https://jcckent.org/media-gallery/
- **Page Title:** `Media & Gallery – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`MEDIA`)
- **Verbatim Main Content:** Heading `Media & Gallery` + 12-photo gallery grid (no captions, raw filename alt texts):
  - `slop55.jpg`, `Sliop-2.jpg`, `sliop5.jpg`, `Sliop.jpg`, `Pastors.jpg`, `Steve-Prayer.jpg`, `Youth.jpg`, `Prayers.jpg`, `Women.jpg`, `Worship.jpg`, `Children.jpg`, `children-1.jpg`.
- **Flag:** ⚠️ Note raw `wp-json` markup contains broken HTML comment remnants (`--> --> -->`).

#### News & Features (Orphaned Blog Index)
- **Source URL:** https://jcckent.org/news-features/
- **Page Title:** `News & Features – Jubilee Covenant Ministries`
- **In Navigation:** No (only linked from `/shop/` sidebar & sitemap)
- **Verbatim Main Content:** Lists the 6 WordPress blog posts below with publication dates (`March 9–28, 2025`), author `JCC Ministries`, and excerpts (3 of which are literal Lorem Ipsum!).

#### Individual WordPress Blog Posts (6 Posts — ALL Empty Bodies)
| Post Title | Source URL | Date | Excerpt Shown on `/news-features/` & Archives (Verbatim) | Actual Single-Post Page Body |
|---|---|---|---|---|
| **Sound of Abundance Meeting** | https://jcckent.org/sound-of-abundance-meeting/ | March 28, 2025 | `Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor…` | ⚠️ Heading only (`Sound of Abundance Meeting` x2) |
| **Lady’s Cruise** | https://jcckent.org/ladys-cruise/ | March 20, 2025 | `Explore the richness of God’s Word through insightful posts that offer guidance, encouragement, and a call to faithful living.` | ⚠️ Heading only (`Lady’s Cruise`) |
| **Join a Department** | https://jcckent.org/join-a-department/ | March 19, 2025 | `Our blog offers a space for spiritual growth, fostering community with reflections, prayers, and stories of God’s grace.` | ⚠️ Heading only (`Join a Department`) |
| **Men’s Breakfast** | https://jcckent.org/mens-breakfast/ | March 17, 2025 | `Contrary to popular belief, Lorem Ipsum is not simply random text...` | ⚠️ Collides with WP page `/mens-breakfast/`; heading only |
| **Home Fellowship** | https://jcckent.org/home-fellowship/ | March 10, 2025 | `Join us as we explore God's love through stories of hope, devotion, and community in our weekly church reflections.` | ⚠️ Heading & breadcrumb only |
| **Family Day – Summer** | https://jcckent.org/family-day-summer/ | March 9, 2025 | `There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.` | ⚠️ Heading & breadcrumb only |

---

### 4.6 Giving, Causes & Ticketing Pages

#### Support Community Outreach & Evangelism (Linked as `GIVE` in Top Nav)
- **Source URL:** https://jcckent.org/cause/support-community-outreach-evangelism/
- **Page Title:** `Support Community Outreach & Evangelism – Jubilee Covenant Ministries`
- **In Navigation:** Yes (`GIVE`)
- **Verbatim Main Content:**
  - Heading: `Support Community Outreach & Evangelism`
  - Buttons: `donate now` (`href="#"` inside `<lifeline-donation-button>`), `contact us` (`https://jcckent.org/contact/`)
  - Subheading: `Community Outreach Programs`
    > We are committed to helping those in need within our local community. Every week, our food pantry provides groceries to struggling families, ensuring they don’t go hungry. Our clothing drives offer much-needed garments to those facing financial hardship, while our homeless outreach programs deliver supplies, blankets, and support to those living on the streets. Through partnerships with local shelters and nonprofit organizations, we also help individuals and families transition into stable living environments. Your donations make these life-changing services possible, allowing us to offer hope and assistance to those facing difficult times.
- **Images Used (Main):** Two external theme demo images hotlinked from `https://deeds.wpcharity.com/wp-content/uploads/2024/10/Donation-2.webp` and `donation-1.webp`.
- **Flags:** ⚠️ **CONFIRM ACCURACY:** Verify whether JCC Kent actually operates a weekly food pantry, clothing drives, and homeless outreach program, or if this text was imported from the Deeds theme demo alongside the two `deeds.wpcharity.com` images! Also verify how donations are processed (no Stripe/PayPal/Tithe.ly URL visible in static HTML).

#### Give (Orphaned)
- **Source URL:** https://jcckent.org/give/
- **Page Title:** `Give – Jubilee Covenant Ministries`
- **Verbatim Main Content:**
  - `Support Community Outreach & Evangelism`
  - `Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto.` *(⚠️ Spanish Lorem Ipsum!)*
  - `We thank you for you support!` *(⚠️ typo: `you` instead of `your`)*
  - `Toady` *(⚠️ typo: `Toady` instead of `Today`)*

#### Causes Donations & Donation Successful (Orphaned)
- **https://jcckent.org/causes-donations/** — Heading `Causes Donations` only (⚠️ empty).
- **https://jcckent.org/donation-successful/** — Heading `Donation Successful` only (⚠️ empty confirmation page; background `Pastors.jpg`).

#### Product / Hello Gorgeous Tickets (Orphaned)
- **Source URL:** https://jcckent.org/product/
- **Page Title:** `Product – Jubilee Covenant Ministries`
- **Verbatim Main Content:**
  - Heading: `Hello Gorgeous TICKETS`
  - Text: `Book your Ticket Online Today General at $150 & VIP at $180`
  - Buttons: `VIP Ticket $180` (`href="#"`), `General Seating $150` (`href="#"`) *(⚠️ both buttons are dead `#` links!)*
- **Images Used (Main):** `https://jcckent.org/wp-content/uploads/2025/03/Header.jpg`.

---

### 4.7 WooCommerce Shop, Account & Legal/Policy Pages

All pages in this group are **orphaned from main navigation** (discoverable via sitemap and `/shop/` sidebar widget):

| Page | Source URL | Verbatim Summary & Flags |
|---|---|---|
| **Shop** | https://jcckent.org/shop/ | Shows 2 products: `Holy Bible ESV` (`$345.00`) and `Trinity Bible` (`Sale! $345.00 -> $300.00`). Sidebar dumps an unfiltered WordPress `Pages` list (exposing all 43 pages including drafts/duplicates), `Archives` (`March 2025`), and `Categories`. ⚠️ **VERIFY:** `$345`/`$300` Bible pricing looks like placeholder test pricing. |
| **Holy Bible ESV** | https://jcckent.org/product/holy-cross-necklace/ | ⚠️ URL slug is still `holy-cross-necklace`. Price: `$345.00`. Description tab: `Products`. Reviews: `No comments yet.` Comments tab: `Support content goes here.` Image: `Bible-5.jpg`. |
| **Trinity Bible** | https://jcckent.org/product/trinity-girls-locket/ | ⚠️ URL slug is still `trinity-girls-locket`. Price: `$345.00` (sale `$300.00`). Description tab: `Product`. Comments tab: `Support content goes here.` Image: `Bible-2.jpg`. |
| **Cart** | https://jcckent.org/cart/ | `Your cart is currently empty!` + `New in store` (2 Bibles). Header bg: `Pastors.jpg`. |
| **Checkout** | https://jcckent.org/checkout/ | Redirects to `https://jcckent.org/cart/` when cart is empty. |
| **Order Success** | https://jcckent.org/order-success-2/ | Completely blank page (no heading, no content). Created `2019-10-26` (theme demo import). |
| **My Account** | https://jcckent.org/my-account/ | Theme login/register shell (`Login to the website`, `Sign Up Now`). Duplicate of `/my-account-2/`. |
| **My account (WC)** | https://jcckent.org/my-account-2/ | WooCommerce login form (`Username or email address`, `Password`, `Remember me`, `Lost your password?`). |
| **Lost Password** | https://jcckent.org/my-account-2/lost-password/ | Standard WooCommerce password reset form (`Username or email`, `Reset password`). |
| **Privacy Policy** | https://jcckent.org/privacy-policy/ | ⚠️ **UNEDITED WORDPRESS DEFAULT TEMPLATE** — literally still contains `"Suggested text: Our website address is: https://jcckent.org."` and `"Suggested text:"` on every single section! |
| **Refund and Returns Policy** | https://jcckent.org/refund_returns/ | ⚠️ **UNEDITED WOOCOMMERCE SAMPLE TEMPLATE** — begins with `"This is a sample page."` and contains literal unfilled placeholders `{email address}`, `{physical address}`, and `{email}`! |

---

### 4.8 Leftover Theme Demo Custom Post Types (`/ministry/`, `/team/`, `/story/`, `/event/`)

All **23 pages** below are live, publicly accessible, and listed in `wp-sitemap.xml`, yet contain **WPCharity "Deeds" theme demo boilerplate** that should be confirmed and purged in the redesign:

1. **Theme Demo Ministries (7 pages — 100% Lorem Ipsum + broken `01 Jan 70` sidebar event date):**
   - https://jcckent.org/ministry/parent-ministry/
   - https://jcckent.org/ministry/children-ministry-2/
   - https://jcckent.org/ministry/men-ministry-2/
   - https://jcckent.org/ministry/student-ministry/
   - https://jcckent.org/ministry/women-ministry/
   - https://jcckent.org/ministry/teacher-ministry/
   - https://jcckent.org/ministry/education-ministry/
2. **Theme Demo Team / Pastors (10 pages — 100% fictional London profiles + Lorem Ipsum):**
   - https://jcckent.org/team/bob-smith/ (`SENIOR PASTOR`, `WeStand Eaton Square 489, London`, `(800) 123.456.7890`, `https://www.janebirkin.com/`, `jane@partyname.com`)
   - https://jcckent.org/team/bella-anni/ (identical dummy contact + Lorem Ipsum)
   - https://jcckent.org/team/charlie-john/ (identical dummy contact + Lorem Ipsum)
   - https://jcckent.org/team/charlene-sophy/ (identical dummy contact + Lorem Ipsum)
   - https://jcckent.org/team/h-a-davidson/ (identical dummy contact + Lorem Ipsum)
   - https://jcckent.org/team/alina-hallen/ (identical dummy contact + Lorem Ipsum)
   - https://jcckent.org/team/julia-jameson/, `julia-jameson-2/`, `julia-jameson-3/`, `julia-jameson-4/` (4 duplicate Lorem Ipsum profiles)
3. **Theme Demo Stories (3 pages — 100% Lorem Ipsum, dated December 22, 2023):**
   - https://jcckent.org/story/we-encourage-the-kids-to-treat-the-pets-with-care/
   - https://jcckent.org/story/we-help-our-community-to-set-their-prayer-timings/
   - https://jcckent.org/story/christianity-makes-your-life-better-if-you-follow-laws/
4. **Contaminated Theme Demo Events (3 pages — JCC Kent metadata mixed with NY/London/Argentina/Lorem Ipsum demo content + broken title tag `...Ministriesticket-blank`):**
   - https://jcckent.org/event/inner-peace-conference/ — Metadata says `Jubilee Covenant Church`, `Pastor Steve`, `835 Central Ave N, Kent WA 98032`, `2025-02-03` to `2025-05-07`, `info@jubileecovenantministries.org`, `Price 150`, `100 tickets`; body has `Events Shedules` [sic] in `Kingston. New York`, `Recrea Hotel on Broadway, 49 West 32nd Street, New York`, `1 212 736-3800`, Lorem Ipsum, and a Google Map of **`London Eye, London, United Kingdom`**.
   - https://jcckent.org/event/youth-worship-services-for-heaven/ — Metadata says `Jubilee Covenant Church`, `Pastor Steve`, `835 Central Ave N`, `2025-05-30` to `2025-06-06`, `Price 500`, `55 tickets`; body has event-planner marketing text (`10–12 Nov 2025`), `PAUL LAZARIUS Pastors`, and Lorem Ipsum.
   - https://jcckent.org/event/youth-is-gathering-to-learn-music/ — Metadata says `Jubilee Covenant Church`, `Pastor Steve`, `835 Central Ave N`, `2025-06-26` to `2025-08-27`, `Price 789`, `786 tickets`; body lists `Argentina`, `03:03:01 - 08:45:34`, `Roberto Berry (Senior Postor)`, `Babette Chauvet (Cardinal)`, `Saul R. Lopez`, 8 hotlinked church logos from `deeds.wpcharity.com`, Lorem Ipsum, and a Google Map of **`London Eye, London, United Kingdom`**.

---

### 4.9 Utility, Template, Taxonomy & Date Archive Pages

- **Header Template Exposed in Sitemap:** https://jcckent.org/?elementskit_template=kichwa (renders standalone header nav + ElementsKit `"Edit Content"` placeholder).
- **Category Archives:** https://jcckent.org/category/daily-news/ (2 posts: *Join a Department*, *Home Fellowship*), https://jcckent.org/category/single/ (4 posts: *Sound of Abundance Meeting*, *Lady's Cruise*, *Men's Breakfast*, *Family Day – Summer*).
- **Product Category Archives:** https://jcckent.org/product-category/bibles/, `/books/`, `/apparels/` (all 3 display the same 2 Bibles).
- **Team Category Archives:** https://jcckent.org/team_category/pastors/ (4 Julia Jameson demos), https://jcckent.org/team_category/staff/ (6 London dummy staff demos).
- **Author Archive:** https://jcckent.org/author/jccministries/ (all 6 blog posts).
- **Date Archives (HTTP 200):** `/2025/03/`, `/2025/03/28/`, `/2025/03/20/`, `/2025/03/19/`, `/2025/03/17/`, `/2025/03/10/`, `/2025/03/09/`.
- **WooCommerce Add-to-Cart Query URLs (Crawled from `/shop/`):** `https://jcckent.org/?add-to-cart=18727`, `https://jcckent.org/?add-to-cart=18735` (render homepage).

---

## 5. Complete Image & Media Asset Inventory

A total of **139 unique image URLs** were recorded across the site (representing **30 distinct JCC-hosted base assets** + cropped/thumbnail variants, plus **35 externally hotlinked WPCharity theme demo images**). Nearly all images lack meaningful `alt` attributes (`alt=""` or raw filename).

### 5.1 Branding, Logos & Site Icons (Hosted on `jcckent.org`)
| Base Asset URL | Variants Found | Where Used | Alt Text |
|---|---|---|---|
| `https://jcckent.org/wp-content/uploads/2025/03/Logos.png` | `Logos-300x107.png` | Global Header (all 111 pages) | `""` |
| `https://jcckent.org/wp-content/uploads/2025/03/cropped-Group-4-1-1-3-270x270.png` | `-32x32.png`, `-180x180.png`, `-192x192.png` | Site Favicon / App Icon (all 111 pages) | `""` |

### 5.2 Real JCC Photography, Leadership, Ministry & Event Images (Hosted on `jcckent.org`)
| Asset Base Filename (under `/wp-content/uploads/`) | Variants Found | Pages & Placement | Alt Text |
|---|---|---|---|
| `2025/05/Main-BG.jpg` | Full | Homepage (`/`) — Hero banner | `Main BG` |
| `2025/05/JCC-01.jpg` | Full | `/home-2/` — Older hero banner | `JCC 01` |
| `2025/05/JCC-1.jpg` to `JCC-6.jpg` (6 photos) | Full | Homepage (`/`) & `/home-2/` — Hero/worship photo grid | `JCC 1`–`JCC 6` |
| `2025/05/Steve-1h.jpg` | `-300x300`, `-150x150`, `-100x100` | Homepage (`/`) — Pastor Steve's Desk | `""` |
| `2025/05/Steve-1g.jpg` | `-300x300`, `-150x150`, `-100x100` | `/home-2/` — Pastor Steve's Desk | `""` |
| `2025/05/Steve-1.jpg` | `-300x300`, `-150x150`, `-100x100` | Homepage (`/`) & `/home-2/` — Pastor section | `""` |
| `2025/03/Picture-2.jpg` | `-839x1024`, `-768x938`, `-600x733`, `-246x300` | `/meet-our-pastor/` — Pastor Steve portrait | `""` |
| `2025/03/Picture-34.jpg` | `-947x1024`, `-768x831`, `-600x649`, `-277x300` | `/about-us/` — Feature photo | `""` |
| `2025/03/Pastors.jpg` | Full + Elementor thumb | `/media-gallery/`; also page banner bg on `/cart/`, `/my-account/`, `/my-account-2/`, `/privacy-policy/`, `/refund_returns/`, `/donation-successful/` | `Pastors` (gallery) / `""` |
| `2025/03/Steve-Prayer.jpg` | Full + Elementor thumb | `/media-gallery/` | `Steve Prayer` |
| `2025/03/Header.jpg` | `-1024x528`, `-768x396`, `-600x309`, `-300x155` | `/product/` (Hello Gorgeous Tickets banner) | `""` |
| `2024/06/Worship.jpg` | `-1170x460_c`, `-460x490`, `-379x204_c`, Elementor thumbs (x2) | `/`, `/home-2/`, `/about-us/`, `/ministries/`, `/media-gallery/`, `/prayers/praise-worship-ministry/` | `Worship` / `""` |
| `2024/06/Prayers.jpg` | `-1170x460_c`, `-460x490`, `-379x204_c`, Elementor thumbs (x2) | `/`, `/home-2/`, `/about-us/`, `/ministries/`, `/media-gallery/`, `/prayers/intercessory-ministry/` | `Prayers` / `""` |
| `2024/06/Youth.jpg` | `-1170x460_c`, `-460x490`, `-379x204_c`, Elementor thumbs (x2) | `/`, `/home-2/`, `/about-us/`, `/ministries/`, `/media-gallery/`, `/prayers/jcc-teens-ministry/` | `Youth` / `""` |
| `2024/06/Children.jpg` | Full + Elementor thumbs (x2) | `/ministries/`, `/media-gallery/` | `Children` |
| `2024/06/children-1.jpg` | `-1170x460_c`, `-379x204_c`, Elementor thumb | `/`, `/home-2/`, `/media-gallery/`, `/prayers/jcc-kidz-church/` | `children` / `""` |
| `2024/09/Women.jpg` | `-1170x460_c`, `-460x490`, `-379x204_c`, Elementor thumbs (x2) | `/`, `/home-2/`, `/about-us/`, `/ministries/`, `/media-gallery/`, `/prayers/womens-ministry/` | `Women` / `""` |
| `2025/04/Men-379x204_c.jpg` | `Men-1170x460_c.jpg` | `/`, `/home-2/`, `/prayers/mens-ministry/` | `""` |
| `2025/04/Couples-379x204_c.jpg` | `Couples-1170x460_c.jpg` | `/`, `/home-2/`, `/prayers/couples-ministry/` | `""` |
| `2025/04/Church-Keepers-379x204_c.jpg` | `Church-Keepers-1170x460_c.jpg` | `/`, `/home-2/`, `/prayers/church-keepers/` | `""` |
| `2025/04/Hosp-379x204_c.jpg` | `Hosp-1170x460_c.jpg` | `/`, `/home-2/`, `/prayers/hospitality/` | `""` |
| `2025/04/Outreach-379x204_c.jpg` | `Outreach-1170x460_c.jpg` | `/`, `/home-2/`, `/prayers/outreach-ministry/` | `""` |
| `2024/01/Sliop.jpg`, `Sliop-2.jpg`, `sliop5.jpg`, `sliop55-319x447_c.jpg`, `slop55.jpg` | `-319x447_c`, `-370x293_c`, `-409x256_c`, `-214x300`, Elementor thumbs | `/`, `/ministries/`, `/sermons/`, `/events/`, `/media-gallery/`, `/event/inner-peace-conference/` | `Sliop`, `Sliop 2`, `sliop5`, `slop55` / `""` |

### 5.3 WooCommerce Product Images (Hosted on `jcckent.org`)
- `https://jcckent.org/wp-content/uploads/2024/09/Bible-5.jpg` (`alt='Holy Bible ESV'`) — `/shop/`, `/cart/`, `/product/holy-cross-necklace/`, `/product/trinity-girls-locket/`, product categories
- `https://jcckent.org/wp-content/uploads/2024/09/Bible-2.jpg` (`alt='Trinity Bible'`) — `/shop/`, `/cart/`, `/product/trinity-girls-locket/`, `/product/holy-cross-necklace/`, product categories

### 5.4 External Hotlinked Theme Demo Images (`https://deeds.wpcharity.com/...` — ⚠️ REMOVE)
35 external URLs are hotlinked directly from the WPCharity Deeds theme demo server:
- **On `/videos/` (12 images):** `photo-1519491050282-cf00c82424b4-scaled.jpg`, `03.jpg`, `home2-image1-copyright-...jpg`, `book-church.jpg`, `church.jpg`, `gallery12.jpg`, `Layer-102-copy.png`, `parallax1.jpg`, `image-2-1.jpg`, `02.jpg`, `new-slide-home-two-deeds-one1.jpg`, `istockphoto-656607690-612x612-1.png`.
- **On `/cause/support-community-outreach-evangelism/` (2 images):** `Donation-2.webp`, `donation-1.webp`.
- **On `/sermon/hello-gorgeous-woman/`, `/sermon/kidz-fest/`, `/sermon/sound-of-abundance/`, `/event/youth-worship-services-for-heaven/` (1 image):** `pastor-info-1.jpg`.
- **On `/event/inner-peace-conference/` & `/event/youth-worship-services-for-heaven/` (8 images):** `hotel-logo-1.png`, `second.png`, `third.png`, `istockphoto-656607690-612x612-1.jpg`, `-1.png`, `-2.png`, `-4.png`, `-5.png`.
- **On `/event/youth-is-gathering-to-learn-music/` (11 images):** `team-image-1-1.jpg`, `team-image-2.jpg`, `team-image-3.jpg`, `church-1.png`, `church-circle.png`, `citizens.png`, `lazarus-church.png`, `passion-week.png`, `risen-and-glorified.png`, `the-church.png`, `trinity.png`.

---

## 6. Outdated, Duplicated, Incomplete & Inaccurate Information Flags

### A. Critical Contact, Schedule & Brand Inaccuracies
1. **Conflicting Street Addresses:** `827 Central Ave N Kent WA - 98032` (footer on every page) vs. `835 Central Ave N, Kent WA 98032` (`/contact/`, `/get-involved/`, `/events/`, `/event/*`).
2. **Invalid Phone Number:** `+1 2020 17 870` (9 digits after `+1`; appears site-wide).
3. **Missing Sunday Service Time:** Homepage says `"Join us every Sunday"` without any time.
4. **Missing Home Fellowship Day(s):** `/about-us/` states `7 PM to 8:30 PM` without specifying which weekday(s).
5. **Inconsistent Organization Name:** *Jubilee Covenant Ministries*, *Jubilee Covenant Center*, *Jubilee Covenant Centre*, *Jubilee Covenant Church*, *JCC*.
6. **Two Contact Email Domains:** `info@jcckent.org` vs. `info@jubileecovenantministries.org`.
7. **Outdated Copyright Year:** Footer displays `©2025`.

### B. Severe Content Duplication & Copy-Paste Errors
8. **Duplicate Ministry Architecture:** Every ministry exists on `/slug/` (top nav) AND `/prayers/slug/` (homepage cards), PLUS 7 theme demo `/ministry/slug/` posts.
9. **Wrong Ministry Descriptions Published Live:**
   - `/mens-ministry/` displays *JCC Teens Ministry (Generation Restored)* copy (`Led by Min Benny and Joy`).
   - `/prayers/mens-ministry/` displays *Praise & Worship Ministry* copy (`LED by Pastor David Keen`).
   - `/prayers/couples-ministry/`, `/prayers/church-keepers/`, `/prayers/hospitality/`, and `/prayers/outreach-ministry/` all display *Women’s Ministry – Women of Virtue* copy.
10. **Duplicate Homepage:** `/home-2/` is an older live copy of `/` with `"Jubilee Covenant Centre"` and Lorem Ipsum news (`Arnold Filmar`).
11. **Duplicate Account Pages:** `/my-account/` and `/my-account-2/` both live.
12. **URL Slug Collision:** `/mens-breakfast/` exists as both a WP page (`2025-04-29`) and a WP post (`2025-03-17`), plus `/sermon/mens-breakfast/`.

### C. Incomplete, Empty & Placeholder Pages
13. **16 Empty/Blank Live Pages:** `/praise-worship-ministry/`, `/intercessory-ministry/`, `/couples-ministry/`, `/church-keepers/`, `/hospitality/`, `/outreach-ministry/`, `/sound-of-abundance/`, `/kidz-fest/`, `/ladies-cruise/`, `/judah-praise/`, `/past-events/`, `/causes-donations/`, `/donation-successful/`, `/order-success-2/`, plus all 6 blog post pages having empty bodies.
14. **6 `"Coming Soon"` / `"Loading ..."` Pages:** All 6 `/sermon/*` posts.
15. **Lorem Ipsum Across Live Pages:** `/give/` (Spanish Lorem Ipsum), `/home-2/`, `/news-features/` (3 posts), all 7 `/ministry/*` posts, all 10 `/team/*` posts, all 3 `/story/*` posts, all 3 `/event/*` posts.
16. **Unedited Legal Templates:** `/privacy-policy/` still prints `"Suggested text:"`; `/refund_returns/` still prints `"This is a sample page."`, `{email address}`, `{physical address}`, and `{email}`.
17. **Placeholder Videos:** `/videos/` repeats Elementor's demo video `XHOmBV4js_E` 12 times.
18. **Placeholder Shop Slugs & Suspect Pricing:** `/product/holy-cross-necklace/` (`Holy Bible ESV`, `$345`) and `/product/trinity-girls-locket/` (`Trinity Bible`, `$300`).

### D. Broken Links, Staging URLs & UX/Form Defects
19. **Hardcoded Staging Link in Top Nav (All Pages):** `EVENTS -> Hello Gorgeous Woman` points to `http://hellog.enezaits55.sg-host.com/`.
20. **Hardcoded Theme Demo Link on `/join-a-church/`:** Page heading links to `https://deeds.wpcharity.com/prayer-request/`.
21. **7 Internal HTTP 404 Broken Links:** `/childrens-ministry/` and `/youth-ministry/` (linked from `/ministries/`), plus 5 broken date archive links (`2024/06/10/`, `2024/09/20/`, `2025/04/29/`, `2024/01/04/`, `2023/12/19/`).
22. **Dead `#` Links Everywhere:** All 5 footer social icons, Homepage `Latest News` `Read More` buttons (link to `/`), `/product/` ticket buttons (`VIP Ticket $180`, `General Seating $150`), and share links on event/sermon/team pages.
23. **Orphaned High-Value Pages:** `/meet-our-pastor/` and `/what-we-believe/` are unreachable from main navigation.
24. **Broken Form Field Names (`/book-an-event/`):** Duplicate CF7 names (`your-name` x3, `your-number` x3).
25. **Copy Typos & Truncation:** `gloriify`, `together..`, `thrive!?`, `Toady`, `We thank you for you support!`, `You Message`, `Yourr Message`, `Praise & Worship…`, `Engaging teens in faith &`, `Events Shedules`, `Senior Postor`, `Ministriesticket-blank` in `<title>` tags, `01 Jan 70` Unix-epoch event date.

---

## 7. Complete List of Inspected vs. Inaccessible URLs

### 7.1 Successfully Inspected URLs (111 HTTP 200 Responses + Sitemaps & Endpoints)

#### Sitemaps, Robots & REST Endpoints Inspected (HTTP 200)
- `https://jcckent.org/robots.txt`
- `https://jcckent.org/sitemap.xml` & `https://jcckent.org/wp-sitemap.xml`
- All 15 child sitemaps: `wp-sitemap-posts-post-1.xml`, `wp-sitemap-posts-page-1.xml`, `wp-sitemap-posts-elementskit_template-1.xml`, `wp-sitemap-posts-event-1.xml`, `wp-sitemap-posts-product-1.xml`, `wp-sitemap-posts-prayers-1.xml`, `wp-sitemap-posts-sermon-1.xml`, `wp-sitemap-posts-story-1.xml`, `wp-sitemap-posts-ministry-1.xml`, `wp-sitemap-posts-team-1.xml`, `wp-sitemap-posts-cause-1.xml`, `wp-sitemap-taxonomies-category-1.xml`, `wp-sitemap-taxonomies-product_cat-1.xml`, `wp-sitemap-taxonomies-team_category-1.xml`, `wp-sitemap-users-1.xml`
- `https://jcckent.org/wp-json/wp/v2/types`, `/pages?per_page=100`, `/posts?per_page=100`

#### Core, Ministry, Event, Media, Giving & Utility Pages (43 WordPress Pages — HTTP 200)
1. `https://jcckent.org/`
2. `https://jcckent.org/home-2/`
3. `https://jcckent.org/about-us/` *(also `/about` → 301 redirect here)*
4. `https://jcckent.org/meet-our-pastor/`
5. `https://jcckent.org/what-we-believe/`
6. `https://jcckent.org/join-a-church/`
7. `https://jcckent.org/get-involved/`
8. `https://jcckent.org/contact/`
9. `https://jcckent.org/ministries/`
10. `https://jcckent.org/womens-ministry/`
11. `https://jcckent.org/mens-ministry/`
12. `https://jcckent.org/jcc-teens-ministry/`
13. `https://jcckent.org/jcc-kidz-church/`
14. `https://jcckent.org/praise-worship-ministry/`
15. `https://jcckent.org/intercessory-ministry/`
16. `https://jcckent.org/couples-ministry/`
17. `https://jcckent.org/church-keepers/` *(also `/Church` → redirect here)*
18. `https://jcckent.org/hospitality/`
19. `https://jcckent.org/outreach-ministry/`
20. `https://jcckent.org/events/`
21. `https://jcckent.org/past-events/`
22. `https://jcckent.org/book-an-event/`
23. `https://jcckent.org/kidz-fest/`
24. `https://jcckent.org/sound-of-abundance/`
25. `https://jcckent.org/ladies-cruise/`
26. `https://jcckent.org/judah-praise/`
27. `https://jcckent.org/sermons/`
28. `https://jcckent.org/videos/`
29. `https://jcckent.org/media-gallery/`
30. `https://jcckent.org/news-features/`
31. `https://jcckent.org/give/`
32. `https://jcckent.org/causes-donations/`
33. `https://jcckent.org/donation-successful/`
34. `https://jcckent.org/product/`
35. `https://jcckent.org/shop/`
36. `https://jcckent.org/cart/`
37. `https://jcckent.org/checkout/` *(redirected to `/cart/`)*
38. `https://jcckent.org/order-success-2/`
39. `https://jcckent.org/my-account/`
40. `https://jcckent.org/my-account-2/`
41. `https://jcckent.org/my-account-2/lost-password/`
42. `https://jcckent.org/privacy-policy/`
43. `https://jcckent.org/refund_returns/`

#### WordPress Blog Posts (6 Posts — HTTP 200)
44. `https://jcckent.org/mens-breakfast/` *(slug also shared with WP page)*
45. `https://jcckent.org/home-fellowship/`
46. `https://jcckent.org/family-day-summer/`
47. `https://jcckent.org/ladys-cruise/`
48. `https://jcckent.org/join-a-department/`
49. `https://jcckent.org/sound-of-abundance-meeting/`

#### Custom Post Types (42 Pages — HTTP 200)
- **`prayers` (10):** `/prayers/jcc-teens-ministry/`, `/prayers/praise-worship-ministry/`, `/prayers/intercessory-ministry/`, `/prayers/jcc-kidz-church/`, `/prayers/womens-ministry/`, `/prayers/couples-ministry/`, `/prayers/church-keepers/`, `/prayers/hospitality/`, `/prayers/outreach-ministry/`, `/prayers/mens-ministry/`
- **`sermon` (6):** `/sermon/ladies-cruise/`, `/sermon/kidz-fest/`, `/sermon/sound-of-abundance/`, `/sermon/hello-gorgeous-woman/`, `/sermon/mens-breakfast/`, `/sermon/judah-praise/`
- **`event` (3):** `/event/inner-peace-conference/`, `/event/youth-worship-services-for-heaven/`, `/event/youth-is-gathering-to-learn-music/`
- **`ministry` (7):** `/ministry/parent-ministry/`, `/ministry/children-ministry-2/`, `/ministry/men-ministry-2/`, `/ministry/student-ministry/`, `/ministry/women-ministry/`, `/ministry/teacher-ministry/`, `/ministry/education-ministry/`
- **`team` (10):** `/team/bob-smith/`, `/team/bella-anni/`, `/team/charlie-john/`, `/team/charlene-sophy/`, `/team/h-a-davidson/`, `/team/alina-hallen/`, `/team/julia-jameson/`, `/team/julia-jameson-2/`, `/team/julia-jameson-3/`, `/team/julia-jameson-4/`
- **`story` (3):** `/story/we-encourage-the-kids-to-treat-the-pets-with-care/`, `/story/we-help-our-community-to-set-their-prayer-timings/`, `/story/christianity-makes-your-life-better-if-you-follow-laws/`
- **`product` (2):** `/product/holy-cross-necklace/`, `/product/trinity-girls-locket/`
- **`cause` (1):** `/cause/support-community-outreach-evangelism/`

#### Templates, Taxonomies, Author, Date & Query URLs (18 URLs — HTTP 200)
- `https://jcckent.org/?elementskit_template=kichwa`
- `https://jcckent.org/category/daily-news/`, `https://jcckent.org/category/single/`
- `https://jcckent.org/product-category/bibles/`, `/books/`, `/apparels/`
- `https://jcckent.org/team_category/pastors/`, `/staff/`
- `https://jcckent.org/author/jccministries/`
- `https://jcckent.org/2025/03/`, `/2025/03/28/`, `/2025/03/20/`, `/2025/03/19/`, `/2025/03/17/`, `/2025/03/10/`, `/2025/03/09/`
- `https://jcckent.org/?add-to-cart=18727`, `https://jcckent.org/?add-to-cart=18735`
- Plus 2 alias redirects confirmed: `https://jcckent.org/about` (→ `/about-us/`), `https://jcckent.org/Church` (→ `/church-keepers/`).

---

### 7.2 Pages / URLs Not Accessible or Not Audited

#### Broken Internal URLs Returning HTTP 404 (Could Not Access Content)
1. `https://jcckent.org/childrens-ministry/` — **HTTP 404** (linked from `https://jcckent.org/ministries/`)
2. `https://jcckent.org/youth-ministry/` — **HTTP 404** (linked from `https://jcckent.org/ministries/`)
3. `https://jcckent.org/2024/06/10/` — **HTTP 404** (linked from `/prayers/` & `/team_category/pastors/`)
4. `https://jcckent.org/2024/09/20/` — **HTTP 404** (linked from `/prayers/womens-ministry/`)
5. `https://jcckent.org/2025/04/29/` — **HTTP 404** (linked from `/prayers/couples-ministry/` and 4 other `/prayers/` posts)
6. `https://jcckent.org/2024/01/04/` — **HTTP 404** (linked from `/team_category/staff/`)
7. `https://jcckent.org/2023/12/19/` — **HTTP 404** (linked from `/team_category/staff/`)
8. `https://jcckent.org/sitemap_index.xml` — **HTTP 404** *(standard WP sitemap lives at `/wp-sitemap.xml` / `/sitemap.xml`)*

#### External / Non-`jcckent.org` URLs Linked from the Site (Not Audited)
- `http://hellog.enezaits55.sg-host.com/` — External SiteGround staging host linked from main header menu (`EVENTS -> Hello Gorgeous Woman`); outside `jcckent.org` and not inspected.
- `https://deeds.wpcharity.com/prayer-request/` — External WPCharity theme demo page linked from `/join-a-church/` heading; outside `jcckent.org` and not inspected.

#### Restricted / Non-Public WordPress Areas (Not Audited)
- `/wp-admin/`, `/wp-login.php`, authenticated WooCommerce account views, and client-side interactive JavaScript modal states (specifically the `<lifeline-donation-button>` payment drawer on `/cause/support-community-outreach-evangelism/`).
