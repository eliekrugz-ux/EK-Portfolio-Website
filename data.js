// All site content lives here. Edit this file to update the portfolio —
// no other file needs to change.
//
// Anything marked TODO is something only Elie knows (handles, trips, photos).
// Empty URLs are hidden automatically, so the site never shows a dead link.

window.SITE = {
  name: "Elie Krugolets",
  short: "Elie.",
  initials: "e/k",
  headline: "Finance student, builder, operator.",
  photo: "photo.jpg", // passport photo on the About page
  location: "Brooklyn, New York",
  timezone: "America/New_York",
  email: "eliekrugz@gmail.com",

  // Short links in the header. A platform with no url stays hidden.
  socials: [
    { label: "IN", name: "LinkedIn", url: "https://www.linkedin.com/in/elie-krugolets" },
    { label: "IG", name: "Instagram", url: "https://www.instagram.com/eliemmos/" },
    { label: "TT", name: "TikTok", url: "https://www.tiktok.com/@eliemmos" },
    { label: "X", name: "X", url: "https://x.com/eliekrugz" },
    { label: "GH", name: "GitHub", url: "https://github.com/eliekrugz-ux" },
  ],

  // The Socials page, laid out like a creator media kit.
  // Numbers are from each profile on the date in `statsAsOf`; update them when they grow.
  mediaKit: {
    handle: "@eliemmos",
    avatar: "avatars/profile.jpg", // the profile picture used on Instagram and TikTok
    bio: "NYC-based creator making lifestyle, fashion, travel and startup culture content.",
    niches: ["Lifestyle", "Fashion", "Travel", "Finance & fintech", "Startups", "NYC"],
    statsAsOf: "Dec 2026",
    // Per-account numbers, added up from each public post on the date in `statsAsOf`.
    // Instagram likes/comments cover the posts visible to the public (12 of 19 on @eliemmos).
    // TikTok numbers were confirmed from Elie's screenshots on 2026-09-24.
    accounts: [
      // Views are the 5 public reels (519K + 18K + 16.9K + 2,056 + 9, public profile 2026-12-24); likes/comments add the reels to the 12 public photo posts.
      // Shares include reposts (15.7K + 1,160, 708 + 30, 134 + 13). From Elie's screenshots, 2026-09-24.
      { platform: "Instagram", handle: "@eliemmos", role: "Personal", url: "https://www.instagram.com/eliemmos/", avatar: "avatars/profile.jpg",
        followers: 671, posts: 19, views: 555965, likes: 30786, comments: 765, shares: 17745, saves: 1564 },
      // TikTok @eliemmos: views 107.2K + 32.7K + 2,929 and likes = profile total (19.2K, rounded), public profile 2026-12-24.
      { platform: "TikTok", handle: "@eliemmos", role: "Personal", url: "https://www.tiktok.com/@eliemmos", avatar: "avatars/profile.jpg",
        followers: 312, posts: 3, views: 142829, likes: 19200, comments: 224, shares: 3218, saves: 817 },
      // Whole account, 10 reels: views 2251 + 2055 + 4007 + 1183 + 711 + 874 + 1494 + 3052 + 706 + 2282; likes 85 + 40 + 131 + 61 + 47 + 51 + 48 + 107 + 41 + 107;
      // comments 16 + 9 + 4 + 8 + 2 + 6 + 10 + 12. From Elie, 2026-11-04. Shares + reposts: 12 + 9 + 8 + 34 + 5 + 6 + 7 + 5 + 16 + 23 + 7 + 13.
      // Views also include the deleted Onsen Retreat reel (3,565).
      // Views updated 2026-12-24 from the full public reels grid (all 21 reels): 54,960, + 3,565 Onsen.
      // Likes/comments/shares are still the 2026-11-04 numbers (not public).
      { platform: "Instagram", handle: "@eliemmos.mp4", role: "UGC & professional", url: "https://www.instagram.com/eliemmos.mp4/", avatar: "avatars/profile.jpg",
        followers: 157, posts: 21, views: 58525, likes: 718, comments: 67, shares: 145 },
      // Flip UGC lives here for now; the Flip brand card shows the same videos.
      { platform: "TikTok", handle: "@eliemmos.mp4", role: "UGC & professional", url: "https://www.tiktok.com/@eliemmos.mp4", avatar: "avatars/profile.jpg",
        followers: 1, posts: 2, views: 268, likes: 3, comments: 0, shares: 0, saves: 0 },
      // Finance UGC account (Flip + Raijin). Views are from the one reel (636, from Elie, 2026-10-10); it is no longer public. Followers from the public profile, 2026-12-24.
      { platform: "Instagram", handle: "@eliemmos.xlxs", role: "Finance UGC", url: "https://www.instagram.com/eliemmos.xlxs/", avatar: "avatars/xlxs.jpg",
        followers: 10, posts: 0, views: 636, likes: 36, comments: 6 },
      // LinkedIn views = post impressions over the last 365 days (97,736), from Elie, 2026-12-24. Followers (645) from Elie, 2026-12-07.
      { platform: "LinkedIn", handle: "elie-krugolets", role: "Professional", url: "https://www.linkedin.com/in/elie-krugolets", avatar: "avatars/profile.jpg",
        followers: 645, views: 97736 },
    ],
    brands: [
      { name: "Todd Agriscience", logo: "brands/todd.svg", what: "A deep-tech agriculture startup building farm sustainability management software", role: "GTM Intern", when: "Nov 2026 · current",
        // Wordmark from toddagriscience.com. Colors from the site: off-white #FDFDFB, ink #2A2727, leaf green from its photography.
        theme: { light: true, logoBg: "#fdfdfb", bg: "linear-gradient(155deg, #fdfdfb 0%, #eef0e6 100%)", line: "#9db48a", accent: "#2a2727", ink: "#fdfdfb", font: "'Inter', Arial, sans-serif" },
        links: [["toddagriscience.com", "https://toddagriscience.com"], ["Todd on Instagram", "https://www.instagram.com/toddagriscience/"]] },
      { name: "Flip", logo: "brands/flip.png", what: "The AI money manager you text in iMessage", role: "UGC creator", when: "2026 · current",
        // Flip UGC: 2 TikToks on @eliemmos.mp4 (268 views, 2026-09-24) + the Flip/Raijin reel on @eliemmos.xlxs (636 views, 2026-10-22).
        // Not counted in his own totals.
        stats: { views: 904, likes: 39, comments: 6, videos: 3 },
        statsNote: "UGC on @eliemmos.mp4 · TikTok and @eliemmos.xlxs · Instagram",
        theme: { bg: "linear-gradient(155deg, #243b61 0%, #0f1d36 45%, #070d1a 100%)", line: "#2a3f63", accent: "#bcd3f2", ink: "#0b1628", font: "'Faculty Glyphic', serif" },
        links: [["My Flip videos", "https://www.instagram.com/eliemmos.xlxs/"], ["Flip on Instagram", "https://www.instagram.com/fliptexts/"], ["Flip on TikTok", "https://www.tiktok.com/@fliptexts"]] },
      { name: "Raijin", logo: "brands/raijin.png", what: "AI agents that trade for you", role: "UGC creator", when: "2026 · current",
        // The Flip/Raijin reel on Instagram @eliemmos.xlxs (2026-10-22). Not counted in his own totals.
        stats: { views: 636, likes: 36, comments: 6, videos: 1 },
        statsNote: "Finance UGC on @eliemmos.xlxs · Instagram",
        theme: { bg: "linear-gradient(155deg, #13232c 0%, #0d1118 50%, #0a0a0f 100%)", line: "#1d3540", accent: "#6ef0fb", ink: "#0a0a0f", font: "'Shippori Mincho B1', serif" },
        links: [["My Raijin video", "https://www.instagram.com/eliemmos.xlxs/"], ["raijin.trade", "https://raijin.trade"], ["Raijin on Instagram", "https://www.instagram.com/raijin.trade/"], ["Raijin on TikTok", "https://www.tiktok.com/@raijin.trade"]] },
      { name: "Onsen Retreat", logo: "brands/onsen-wordmark.svg", what: "A one-week creative retreat in Beppu, Japan", role: "Promoter", when: "2026",
        // Numbers from the Onsen reel on Instagram @eliemmos.mp4 (screenshot, 2026-09-24); shares include 2 reposts.
        stats: { views: 3565, likes: 71, comments: 9, shares: 17 },
        statsNote: "Promo reel on @eliemmos.mp4 · Instagram",
        theme: { light: true, logoBg: "#f0ece3", bg: "linear-gradient(155deg, #f4f0e7 0%, #ebe5d8 100%)", line: "#f4b37c", accent: "#0f0f0f", ink: "#f0ece3", font: "'Inclusive Sans', sans-serif" },
        links: [["onsen-retreat.com", "https://onsen-retreat.com"], ["Onsen on Instagram", "https://www.instagram.com/onsenretreat/"]] },
      { name: "Forge", logo: "brands/forge.png", what: "Your people, all in one place", role: "Founder · content & street interviews", when: "2026 · current",
        // @forgenetwork.app on TikTok (14,633 views) + Instagram (2,078 reel views), public profiles 2026-12-24.
        // Likes, comments and saves: screenshots, 2026-09-24. Not counted in Elie's own totals.
        stats: { views: 16711, likes: 336, comments: 6, saves: 21 },
        statsNote: "3 campus street interviews at Baruch and NYU · TikTok + Instagram",
        theme: { logoBg: "#faf9f5", bg: "linear-gradient(155deg, #26211d 0%, #1a1917 50%, #131315 100%)", line: "#3a2d25", accent: "#e08a5c", ink: "#17130f", font: "'Source Serif 4', Georgia, serif" },
        links: [["Instagram", "https://www.instagram.com/forgenetwork.app/"], ["TikTok", "https://www.tiktok.com/@forgenetwork.app"], ["Website", "https://forgenetwork.app"]] },
    ],
    services: [
      ["UGC video ads", "Short-form TikTok and Reels content for brands, delivered raw or edited."],
      ["App demos & walkthroughs", "Screen-and-face videos showing how a product actually works."],
      ["Street interviews", "On-campus and NYC street interviews, like the ones I run for Forge."],
      ["Lifestyle & fashion posts", "Product placement in everyday NYC, travel and outfit content."],
    ],
    elsewhere: [
      { name: "LinkedIn", handle: "elie-krugolets · 645 followers", url: "https://www.linkedin.com/in/elie-krugolets", blurb: "Career updates, wins, and what I'm building." },
      { name: "X", handle: "@eliekrugz", url: "https://x.com/eliekrugz", blurb: "Quick takes on AI, startups and college life." },
      { name: "GitHub", handle: "eliekrugz-ux", url: "https://github.com/eliekrugz-ux", blurb: "The code behind Forge and my other projects." },
    ],
  },

  // Recent posts for the Socials page, newest first. Stats from Elie's LinkedIn screenshot, 2026-10-10.
  posts: [
    { date: "09.26.26", platform: "LinkedIn", url: "https://www.linkedin.com/in/elie-krugolets/recent-activity/all/", text: "I built a portfolio website to showcase my work and lay out where I'm headed.", stats: "469 impressions · 18 reactions · 1 comment" },
    { date: "09.22.26", platform: "LinkedIn", url: "https://www.linkedin.com/in/elie-krugolets/recent-activity/all/", text: "Two weeks ago I launched forgenetwork.app, then tried to market it with zero audience. Here's what happened.", stats: "796 impressions · 22 reactions · 8 comments" },
    { date: "09.08.26", platform: "LinkedIn", url: "https://www.linkedin.com/in/elie-krugolets/recent-activity/all/", text: "This past year I went to a lot of mixers full of creators, builders and execs. Why I built Forge.", stats: "1,486 impressions · 27 reactions · 15 comments · 1 repost" },
    { date: "06.17.26", platform: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7473142007708856320", text: "Selected as an MCU Foundation Scholar, a scholarship supporting my next chapter at Baruch." },
    { date: "06.11.26", platform: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7470643894599258112", text: "Looking back on my year as Key Club President at Murrow: the Sip N' Paint fundraiser with eight schools, and the Leadership Training Conference in Albany." },
    { date: "02.15.26", platform: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn%3Ali%3AugcPost%3A7428619708007931904", text: "STRYDE, Inc. took 1st place at the Virtual Enterprise Citywide Business Plan Competition. Proud to serve as COO of this team." },
  ],

  about: [
    "Hey, I'm Elie.",
    "I'm 18 and studying Finance at Baruch College (CUNY), class of 2030, with an intended minor in Computer Science. Right now I'm a GTM intern at Todd Agriscience, I lead Baruch's AWS Student Builder Group, and I'm a member of Scholars of Finance.",
    "I was born and raised in Brooklyn by immigrant parents.",
    "Professionally, I'm drawn to venture capital, social media marketing, operations and building things. In high school, I served as COO of a 15-person virtual company, led our Key Club chapter, and won New York City's Business Plan Competition. Since then, I've launched three projects of my own: Forge, Signlr and Flipper.",
    "Outside of business, I love posting on Instagram and TikTok, and I've recently gotten into UGC (user-generated content). I also have a deep passion for thrifting and travel.",
  ],

  // One line under the name on the home page.
  focus: ["Entrepreneurship", "Social Media", "Finance"],
  lede: "Finance at Baruch. I build products, make content and go to market for startups. Brooklyn, est. MMVIII.",

  // "Visas" on the home page: what I'm doing right now, newest first.
  now: [
    { role: "GTM Intern", org: "Todd Agriscience", since: "Nov 2026", url: "https://toddagriscience.com" },
    { role: "Student Builder Group Leader", org: "AWS Student Builder Groups, Baruch", since: "Oct 2026" },
    { role: "Member", org: "Scholars of Finance, Baruch", since: "Sep 2026" },
  ],

  // The passport on the About page.
  passport: [
    ["Surname", "Krugolets"],
    ["Given name", "Elie"],
    ["Born", "MMVIII"],
    ["Place of origin", "Brooklyn, New York"],
    ["Studying", "Finance BBA · Baruch '30"],
    ["Minor", "Computer Science (intended)"],
    ["Languages", "English · Russian"],
    ["Plays", "Trombone · Guitar"],
  ],

  // tags: build · finance · lead · school · work · award · travel · life
  timeline: [
    { date: "11.26", text: "Earns Project Destined's Commercial Real Estate Fundamentals certificate", tags: ["finance", "award"], detail: "Completed the Project Destined CRE Fundamentals Certificate Program, awarded November 24, 2026." },
    { date: "11.26", text: "Joins Todd as a GTM intern", tags: ["work"], detail: "Supporting go-to-market at Todd (Todd Agriscience), a deep-tech agriculture startup offering farm sustainability management SaaS. I shadow farmer interviews and turn them into stories for LinkedIn and the company website.", link: "https://toddagriscience.com" },
    { date: "11.26", text: "Spends a month on GTM research at Recurra AI", tags: ["work"], detail: "Researched new customer acquisition channels beyond cold email for a startup offering managed AI sales agents, and designed an AI voice agent campaign experiment." },
    { date: "10.26", text: "Builds Flipper at the Terac Zero Human Hackathon", tags: ["build"], detail: "Built and shipped Flipper in a day at the Terac Zero Human Hackathon: a resale-deals site that finds underpriced second-hand finds (furniture, sneakers, watches, cameras and more) with comps, fees and net profit worked out.", link: "https://flipperdeals.vercel.app" },
    { date: "10.26", text: "Selected as AWS Student Builder Group Leader at Baruch", tags: ["lead", "build", "school"], detail: "Leading Baruch's chapter of AWS Student Builder Groups, building a student community that learns cloud and AI skills through hands-on projects." },
    { date: "09.26", text: "Becomes a Scholars of Finance member at Baruch", tags: ["finance", "lead", "school"], detail: "Completing an 8-week Leadership Development Program on personal values, ethical decision making and leadership in finance, plus weekly workshops on technical finance, career readiness and networking." },
    { date: "09.26", text: "Becomes a Scholars of Finance candidate at Baruch", tags: ["finance", "school"] },
    { date: "09.26", text: "Takes Forge to campus: street interviews, posters, carousels", tags: ["build"], detail: "Got Forge's first users in its opening week through street interviews at NYC colleges and organic content. I designed the whole launch kit myself: posters with QR codes, an Instagram carousel, and LinkedIn and story graphics." },
    { date: "09.26", text: "Launches forgenetwork.app", tags: ["build"], link: "https://forgenetwork.app" },
    { date: "08.26", text: "Starts at Baruch College, Finance BBA", tags: ["school", "finance"], detail: "Bachelor of Business Administration in Finance with an intended minor in Computer Science, class of 2030." },
    { date: "08.26", text: "Starts building Forge", tags: ["build"], detail: "An AI networking platform: one-click LinkedIn import, tags and notes, plus AI features that rank your contacts by how much they can help with a goal, draft the outreach, and answer plain-English questions about your network." },
    { date: "07.26", text: "Completes the JPMorganChase Investment Banking job simulation", tags: ["finance"], link: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/YD2kY95RQxQtXxFTS_Sj7temL583QAYpHXD_6a4be746e3042b5c4db9310f_1783458517108_completion_certificate.pdf" },
    { date: "07.26", text: "Fundamentals of Financial Analysis, London Business School", tags: ["finance"], link: "https://www.coursera.org/account/accomplishments/records/2XECAGE17JEV" },
    { date: "07.26", text: "Builds his own trading-strategy backtesting engine", tags: ["build", "finance"] },
    { date: "07.26", text: "Builds a scanner that pulls internships straight from company career APIs", tags: ["build"] },
    { date: "07.26", text: "Builds an AI pipeline that makes free websites for local businesses", tags: ["build"] },
    { date: "06.26", text: "Graduates Edward R. Murrow High School with a 95.08 GPA", tags: ["school"], detail: "Advanced Regents Diploma with First Honors. Murrow CTE Entrepreneurship and Murrow Music Institute. AP Calculus AB, AP Macroeconomics, AP World & US History." },
    { date: "06.26", text: "Named a Municipal Credit Union Foundation Scholar", tags: ["award", "finance"] },
    { date: "06.26", text: "Earns the NYS Seal of Biliteracy in Russian", tags: ["award", "school"] },
    { date: "06.26", text: "Anthropic certifications: Claude 101, AI Fluency", tags: ["build"], link: "https://verify.skilljar.com/c/89decga5kott" },
    { date: "06.26", text: "Finishes his term as Key Club President", tags: ["lead", "school"], detail: "Led a Sip N' Paint fundraiser in Prospect Park with eight schools, plus food drives and service projects. Attended the 2026 Leadership Training Conference in Albany." },
    { date: "06.26", text: "Builds a full Roblox game, Aura Garden", tags: ["build"] },
    { date: "06.26", text: "Builds GuardOps, an operations app for security companies", tags: ["build"] },
    { date: "05.26", text: "Legal Clerk at the Law Offices of Nataliya Borushchak", tags: ["work"], detail: "I organize physical and digital case files for no-fault and personal-injury claims, and I get to see how a claim goes from filing to settlement." },
    { date: "05.26", text: "Ships Signlr, an AI trading-signals platform", tags: ["build", "finance"], link: "https://signlr.app" },
    { date: "02.26", text: "STRYDE, Inc. wins 1st at the NYC Business Plan Competition", tags: ["award", "lead", "finance"], detail: "Virtual Enterprise Citywide Business Plan Competition. I was COO." },
    { date: "11.25", text: "Marketing & Social Media Intern at BullTaxAccountants", tags: ["work"], detail: "Through the Industry Scholar Program. I posted 5+ times a week around tax-season campaigns." },
    { date: "10.25", text: "1st place, Advertising Club of New York pitch competition", tags: ["award"] },
    { date: "09.25", text: "Becomes COO of STRYDE, Inc. (Virtual Enterprise)", tags: ["lead", "finance"], detail: "15+ people across 4 teams, $550K+ in virtual capital, competing regionally, nationally and internationally." },
    { date: "07.25", text: "AP Scholar Award", tags: ["award", "school"] },
    { date: "07.25", text: "First retail job: Sales Associate at TJX", tags: ["work"], detail: "Up to $5,000 in transactions a shift." },
    { date: "05.25", text: "Microsoft Office Specialist: Word Expert + Office Associate", tags: ["award"] },
    { date: "04.25", text: "Elected Key Club President", tags: ["lead", "school"] },
    { date: "03.25", text: "Microsoft Office Specialist: Excel Associate", tags: ["award", "finance"] },
    { date: "07.24", text: "DYCD summer internship in financial literacy", tags: ["work", "finance"], detail: "Six weeks on accounting, investing and home economics, plus 5+ investment case studies." },
    { date: "02.24", text: "Starts college classes at Kingsborough through College Now", tags: ["school"], detail: "Business Administration and Political Science, dual enrollment." },
    { date: "02.24", text: "First job: Clerk at Effective Dialogue", tags: ["work"] },
    { date: "09.23", text: "Joins Key Club's Events & Fundraising Committee", tags: ["lead"] },
    { date: "09.22", text: "Starts at Edward R. Murrow High School", tags: ["school"] },
    { date: "2008", text: "Elie is born", tags: ["life"], detail: "MMVIII ⚜" },
    // TODO: add the personal ones: first trip abroad, first stock bought, first trombone concert, birthday...
  ],

  work: [
    {
      name: "Forge", ticker: "FRGE", since: "08.26", role: "Founder · solo developer",
      url: "https://forgenetwork.app",
      summary: "An AI networking platform for students. One-click LinkedIn import, tags and notes, and contacts stay local by default. AI features rank your contacts by how much they can help with a goal, draft the outreach, and answer plain-English questions about your network. I got the first users in the opening week through street interviews at NYC colleges.",
      stack: "JavaScript · Supabase · Claude API · Vercel",
    },
    {
      name: "Signlr", ticker: "SGNL", since: "05.26", role: "Founder · solo developer",
      url: "https://signlr.app",
      summary: "A fintech SaaS that turns market data into AI-assisted trade plans for retail traders, built on my own quantitative indicators. It also has a live stock screener, subscription billing and user accounts.",
      stack: "Supabase · Stripe · Alpaca · OpenYield · Claude API",
    },
    {
      name: "Flipper", ticker: "FLPR", since: "10.26", role: "Builder · Terac Zero Human Hackathon",
      url: "https://flipperdeals.vercel.app",
      summary: "A resale-deals site built and shipped in a day at the Terac Zero Human Hackathon. It finds underpriced second-hand furniture, clothing, sneakers, watches, cameras and more, with comps, fees and net profit worked out.",
      stack: "Supabase · Whop · Vercel",
    },
  ],

  journeys: {
    finance: {
      title: "Finance",
      intro: "I didn't come from finance. I've been learning it one step at a time, and each step made the next one make sense.",
      steps: [
        { when: "Sep 2026", title: "Scholars of Finance", text: "Becomes a Scholars of Finance candidate at Baruch." },
        { when: "2026 →", title: "Baruch", text: "BBA at Baruch College, backed by the MCU Foundation scholarship. Next step: a finance internship." },
        { when: "2026", title: "Building with markets", text: "I built Signlr and a backtesting engine to test ideas against real data instead of opinions." },
        { when: "2026", title: "Going deeper", text: "JPMorganChase's investment banking simulation, Financial Analysis from London Business School, and self-study in DCF valuation and M&A." },
        { when: "2025–26", title: "Running a company's books", text: "As COO of STRYDE, Inc. I managed $550K+ in virtual capital and balance sheets, then pitched our business plan to 1st place in NYC." },
        { when: "2025", title: "Handling real money", text: "At TJX I ran a register with up to $5K a shift and balanced the drawer every night. I got my Excel certification that spring." },
        { when: "2024", title: "Learning the basics", text: "A six-week DYCD internship on financial literacy: budgeting, accounting, investing, debt. It's the first time money felt like something I could understand, not just spend." },
      ],
    },
    highschool: {
      title: "High School",
      intro: "Edward R. Murrow High School, Brooklyn, 2022–2026. Four years, a 95.08 GPA, and a lot of after-school hours.",
      steps: [
        { when: "Graduation", title: "Next chapter", text: "Advanced Regents Diploma and the MCU Foundation Scholarship, then on to Baruch." },
        { when: "Senior", title: "Leading", text: "COO of STRYDE, Inc., 1st place at the Ad Club of NY pitch and the NYC Business Plan Competition, first trombonist, and the Seal of Biliteracy in Russian." },
        { when: "Junior", title: "Stepping up", text: "Elected Key Club President. Earned three Microsoft Office Specialist certifications and the AP Scholar Award." },
        { when: "Sophomore", title: "Starting early", text: "Took college courses at Kingsborough through College Now, started my first job as a clerk, and joined Key Club's events & fundraising committee." },
        { when: "Freshman", title: "Finding my people", text: "Joined Key Club and started playing trombone in the wind ensemble." },
      ],
    },
  },

  // Travel map. `map` is the country name in the map data (vendor/countries-50m.json);
  // `at` is [longitude, latitude] for a pin, used for small places that are hard to see.
  travel: {
    home: [-73.94, 40.6],
    places: [
      { name: "United States", region: "North America", map: "United States of America" },
      { name: "Canada", region: "North America", map: "Canada" },
      { name: "Mexico", region: "North America", map: "Mexico" },
      { name: "England", region: "Europe", map: "United Kingdom", at: [-0.13, 51.51] },
      { name: "Scotland", region: "Europe", map: "United Kingdom", at: [-3.19, 55.95] },
      { name: "Northern Ireland", region: "Europe", map: "United Kingdom", at: [-5.93, 54.6] },
      { name: "Ireland", region: "Europe", map: "Ireland", at: [-6.26, 53.35] },
      { name: "France", region: "Europe", map: "France", at: [2.35, 48.86] },
      { name: "Spain", region: "Europe", map: "Spain", at: [-3.7, 40.42] },
      { name: "Italy", region: "Europe", map: "Italy", at: [12.5, 41.9] },
      { name: "Vatican City", region: "Europe", map: "Vatican", at: [12.45, 41.9] },
      { name: "Bermuda", region: "Caribbean & Atlantic", map: "Bermuda", at: [-64.78, 32.3] },
      { name: "Bahamas", region: "Caribbean & Atlantic", map: "Bahamas", at: [-77.35, 25.05] },
      { name: "Jamaica", region: "Caribbean & Atlantic", map: "Jamaica", at: [-76.8, 18.1] },
      { name: "Haiti", region: "Caribbean & Atlantic", map: "Haiti", at: [-72.34, 18.54] },
      { name: "Dominican Republic", region: "Caribbean & Atlantic", map: "Dominican Rep.", at: [-69.93, 18.49] },
      { name: "Puerto Rico", region: "Caribbean & Atlantic", map: "Puerto Rico", at: [-66.1, 18.47] },
      { name: "Saint Martin", region: "Caribbean & Atlantic", map: ["St-Martin", "Sint Maarten"], at: [-63.05, 18.07] },
      { name: "Aruba", region: "Caribbean & Atlantic", map: "Aruba", at: [-69.97, 12.52] },
    ],
    states: ["New York", "New Jersey", "Connecticut", "Massachusetts", "Pennsylvania", "Rhode Island", "Vermont", "Delaware", "Maryland", "District of Columbia", "Virginia", "North Carolina", "Georgia", "Florida", "Louisiana", "Illinois"],
  },

  // The Resume page mirrors Elie_Krugolets_Resume.pdf section by section, word for word
  // (phone number left off the page; it's still in the PDF). Update both together.
  resume: {
    pdf: "Elie_Krugolets_Resume.pdf", // the exact PDF the Print and Download buttons use
    sections: [
      { title: "Education and Honors", items: [
        { org: "Baruch College – City University of New York", where: "New York, NY", when: "Expected June 2030",
          lines: ["Bachelor of Business Administration in Finance | Intended Minor: Computer Science | GPA: 4.0"] },
        { org: "Edward R. Murrow High School", where: "Brooklyn, NY", role: "Murrow CTE Entrepreneurship & Murrow Music Institute", when: "Sep 2022 – Jun 2026",
          lines: ["Cumulative GPA: 95.08 | Honors: ERM First Honors Award Recipient; AP Scholar Award Recipient; Municipal Credit Union Scholar"] },
      ] },
      { title: "Professional Experience", items: [
        { org: "Todd Agriscience (Todd)", where: "Remote", role: "GTM Intern", when: "Nov 2026 – Present", points: [
          "Support go to market initiatives for a deep tech agriculture startup offering farm sustainability management SaaS",
          "Draft and edit farmer stories for LinkedIn and the company website, focused on reader retention to drive brand awareness",
        ] },
        { org: "Content Creator", where: "New York, NY", role: "Independent Creator", when: "Jul 2026 – Present", points: [
          "Create short form content on AI, startups, and college life across Instagram, TikTok, LinkedIn, and X",
          "Generated 850K+ total views and grew an audience of 1,700+ followers across 6 accounts in 6 months",
          "Work with various brands and startups to produce promotional short form content",
        ] },
        { org: "Law Offices of Nataliya Borushchak, PC", where: "Brooklyn, NY", role: "Legal Clerk", when: "May 2026 – Present", points: [
          "File and organize both physical and digital case documents, including no-fault and trip-and-fall personal injury claims",
          "Gain hands-on exposure to the personal injury settlement process, from initial claim filing through settlement and resolution",
        ] },
        { org: "BullTaxAccountants – Industry Scholar Program", where: "Brooklyn, NY", role: "Marketing & Social Media Intern", when: "Oct 2025 – Dec 2025", points: [
          "Conducted market research and created weekly social media content to strengthen firm visibility and audience engagement",
          "Managed 5+ posts per week across platforms, aligning content with firm messaging and seasonal tax campaigns",
        ] },
      ] },
      { title: "Leadership Experience", items: [
        { org: "AWS Student Builder Groups, Baruch College", where: "New York, NY", role: "Student Builder Group Leader", when: "Oct 2026 – Present", points: [
          "Selected to lead Baruch's chapter, building a student community that learns cloud and AI skills through hands-on projects",
        ] },
        { org: "Scholars of Finance, Baruch Chapter", where: "New York, NY", role: "Member", when: "Sep 2026 – Present", points: [
          "Completing an 8-week Leadership Development Program on values, ethical decision making, and leadership in finance",
          "Attend weekly professional workshops covering technical finance topics, career readiness, and networking strategy",
        ] },
        { org: "Virtual Enterprise International, Edward R. Murrow Chapter", where: "Brooklyn, NY", role: "Chief Operating Officer", when: "Sep 2025 – Jun 2026", points: [
          "Led 4 corporate departments and coordinated 15+ members in a student-run firm competing at the national level",
          "Managed $550K+ in virtual capital, overseeing budgeting, financial decisions, and performance tracking",
          "Streamlined internal workflows and cross-department communication to improve execution during competitions",
        ] },
        { org: "Key Club International, Edward R. Murrow Chapter", where: "Brooklyn, NY", role: "President/Volunteer", when: "Sep 2022 – Jun 2026", points: [
          "Led and organized 8+ community service projects and club activities per month",
          "Managed meeting agendas for 80+ members and oversaw 3+ monthly executive board meetings and member outreach",
        ] },
      ] },
      { title: "Projects", items: [
        { org: "Forge – AI-Powered Networking Platform (forgenetwork.app)", where: "Remote", role: "Solo Developer – Founder", when: "Aug 2026 – Sep 2026", points: [
          "Acquired first users within the opening week through organic content and on-campus street interviews across NYC colleges",
          "Designed and shipped a full-stack, AI-powered personal networking platform independently using Anthropic's Claude Code",
          "Built AI features that rank a user's own contacts by relevance to a goal and draft personalized outreach",
        ] },
        { org: "Signlr – AI-Powered Trading Signals Platform (signlr.app)", where: "Remote", role: "Solo Developer – Founder", when: "May 2026 – Aug 2026", points: [
          "Built and shipped a full-stack fintech SaaS product independently using Anthropic's Claude Code, handling all architecture",
          "Integrated OpenYield and Alpaca APIs to power AI-assisted trade plans, a live stock screener, and subscription billing",
        ] },
      ] },
      { title: "Additional Information", info: [
        ["Technical Skills", "Microsoft Office Associate Certification in Excel, PowerPoint, and Word; Short Form Video Production & Editing; User-Generated Content (UGC) & Social Media Content Creation; Google Workspace"],
        ["Languages", "English (Native), Russian (Proficient)"],
        ["Volunteer Experience", "120+ hours of community service, including city cleanups, nonprofit outreach, and fundraising initiatives"],
        ["Certifications", "Anthropic Claude 101 & AI Fluency; J.P. Morgan Investment Banking Job Simulation (Forage); Fundamentals of Financial Analysis (London Business School)"],
        ["Interests", "Making music, AI and consumer tech, social media industry, startup culture, travel"],
      ] },
    ],
    // Extra section on the site only (not in the PDF): the full skills list from LinkedIn.
    skills: {
      "Finance": ["Financial Analysis", "Financial Data Analysis", "DCF Valuation", "Mergers & Acquisitions (M&A)", "Financial Literacy", "Money Management", "Cash Handling"],
      "Business": ["Business Strategy", "Business Development", "Business Planning", "Entrepreneurship", "Operations Management", "Project Management", "Research Skills"],
      "Leadership": ["Leadership", "Organizational Leadership", "Leadership Development", "Community Outreach", "Networking", "Communication"],
      "Marketing": ["Social Media Marketing", "Product Promotion", "UGC & Social Content"],
      "Tech & tools": ["SaaS Product Development", "AI Integration", "Microsoft Office", "Excel", "PowerPoint", "Microsoft Word"],
      "Languages": ["English", "Russian"],
    },
  },
};
