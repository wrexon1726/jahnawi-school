/*
 * site.js — the one file to edit for the school's details.
 *
 * Everything here feeds the whole site: page titles and descriptions, social cards, the
 * JSON-LD structured data Google and AI assistants read about the school, sitemap.xml,
 * robots.txt, llms.txt, the web manifest, the generated favicon and OG image, the header
 * and footer menus, and every contact detail shown on the pages.
 *
 * Empty values are fine: they're left out of the markup and hidden on the live site
 * (in development they show as a dashed "add this" hint).
 */

// Production URL: NEXT_PUBLIC_SITE_URL, else the Vercel production domain, else local dev
const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

export const siteConfig = {
  // ---------- Brand ---------------------------------------------------------------
  name: "Jahnawi School",
  /** The name on the school's signboard */
  legalName: "Jahnawi Vidya Mandir",
  /** Other names people search for, so Google ties them to this site */
  alternateNames: ["Jahnawi Vidya Mandir", "Jahnawi Vidya Mandir Residential School"],
  tagline: "Nurturing young minds from LKG to Grade 8",
  /**
   * ~150 characters: what the school is, what it offers, where. The default meta description,
   * social card text and schema description.
   */
  description:
    "Jahnawi Vidya Mandir is a co-ed residential and day school in Gola, Ramgarh (Jharkhand) for LKG to Grade 8, following the CBSE pattern since 1999.",
  /**
   * The answer you want Google's AI Overview (or ChatGPT) to give for "what is Jahnawi School":
   * plain facts, 2–4 sentences. Shown on the about page and in llms.txt.
   */
  summary:
    "Jahnawi School, known locally as Jahnawi Vidya Mandir, is a co-educational residential school in Gola, Ramgarh district, Jharkhand. Established in 1999, it teaches children from LKG to Grade 8 following the CBSE pattern, for both day scholars and hostel students. Its motto, “Vidya Dadati Vinayam”, means “knowledge gives humility”.",

  url: siteUrl,
  locale: "en_IN", // Open Graph locale
  language: "en-IN", // <html lang> and schema inLanguage
  /** Form submissions are time-stamped in this zone */
  timeZone: "Asia/Kolkata",

  // ---------- School facts ----------------------------------------------------------
  school: {
    established: 1999,
    classes: "LKG to Grade 8",
    curriculum: "CBSE pattern",
    kind: "Co-educational · Day & residential",
    motto: {
      original: "विद्या ददाति विनयम्",
      transliteration: "Vidya Dadati Vinayam",
      meaning: "Knowledge gives humility",
    },
  },

  // ---------- Admissions ------------------------------------------------------------
  admissions: {
    open: true,
    /** The session the site promotes */
    session: "2027–28",
    /** Sessions a parent can pick on the enrolment form */
    sessions: ["2027–28", "2026–27"],
    /** Classes on the enrolment form, youngest first */
    classes: ["LKG", "UKG", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"],
  },

  // ---------- Assets --------------------------------------------------------------
  /** The logo Google shows in the school's knowledge panel (square emblem) */
  logo: "/logo.svg",
  /** 1200×630 social card. "/og" is drawn from this file (src/app/og/route.js); a designed one: public/og.jpg → "/og.jpg" */
  ogImage: "/og",
  /** For the generated favicon, apple icon and social card, and the browser bar — match globals.css */
  colors: {
    background: "#ffffff", // --color-paper
    foreground: "#13261f", // --color-ink
    accent: "#2f5d50", // --color-brand
  },

  // ---------- SEO -----------------------------------------------------------------
  keywords: [
    "Jahnawi School",
    "Jahnawi Vidya Mandir",
    "school in Gola",
    "school in Ramgarh",
    "residential school Jharkhand",
    "CBSE pattern school Ramgarh",
    "LKG to Class 8 school",
    "co-educational school Gola Ramgarh",
    "hostel school Ramgarh",
    "school admission Gola",
  ],
  /** "@handle" for X / Twitter cards */
  twitterHandle: "",

  // ---------- Entity: what search engines and AI assistants learn about the school ----
  entity: {
    /** schema.org type */
    type: "School",
    jobTitle: "",
    worksFor: { name: "", url: "" },
    /** A photo of the school */
    image: "/images/common/campus-front.jpeg",
    foundingDate: "1999",
    /** [{ name: "…", jobTitle: "Founder" }] */
    founders: [],
    areaServed: ["Gola", "Ramgarh", "Jharkhand"],
    knowsAbout: [
      "Pre-primary education",
      "Primary education",
      "Middle school education",
      "CBSE curriculum",
      "Residential schooling",
    ],
    priceRange: "",
    openingHours: [], // ["Mo-Sa 08:00-14:00"]
    geo: { latitude: "", longitude: "" },
    /** Google Business Profile, Wikipedia… (the social links below are added automatically) */
    sameAs: [],
  },

  // ---------- Contact -------------------------------------------------------------
  contact: {
    email: "",
    phone: "", // international format: "+91 98765 43210"
    whatsapp: "", // digits with country code: "919876543210"
    hours: "", // "Mon–Sat, 8:00 am – 2:00 pm"
  },
  address: {
    street: "",
    city: "Gola",
    district: "Ramgarh",
    state: "Jharkhand",
    postalCode: "",
    country: "IN", // ISO code
  },
  /** Google Maps link to the school */
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Jahnawi+Vidya+Mandir+Gola+Ramgarh+Jharkhand",
  /** The map shown on the contact page */
  mapEmbedUrl: "https://maps.google.com/maps?q=Gola%2C%20Ramgarh%2C%20Jharkhand&z=13&output=embed",

  socials: {
    instagram: "",
    facebook: "",
    youtube: "",
    x: "",
    linkedin: "",
  },
};

/**
 * Every page of the site. Drives each page's <title> and meta description (createPageMetadata),
 * sitemap.xml, llms.txt, breadcrumbs and — through `nav` / `legal` — the menus.
 *
 * Add a page: add it here, then create src/app/<path>/page.js and src/components/sections/<page>/.
 *   schemaType  WebPage type for structured data: "AboutPage", "ContactPage", "CollectionPage"…
 *   nav         listed in the header, mobile menu and footer
 *   legal       listed in the footer's bottom bar (privacy, terms)
 *   noIndex     kept out of search results and the sitemap
 */
export const siteRoutes = [
  {
    path: "/",
    label: "Home",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    priority: 1,
    changeFrequency: "weekly",
    nav: true,
  },
  {
    path: "/about",
    label: "About",
    title: "About the School",
    description: `The story, motto and values of ${siteConfig.legalName} — a co-ed residential school in Gola, Ramgarh, teaching LKG to Grade 8 since 1999.`,
    priority: 0.8,
    changeFrequency: "monthly",
    schemaType: "AboutPage",
    nav: true,
  },
  {
    path: "/academics",
    label: "Academics",
    title: "Academics & Curriculum",
    description: `How ${siteConfig.name} teaches LKG to Grade 8: CBSE-pattern curriculum, subjects by stage, activity-based learning and regular assessment.`,
    priority: 0.8,
    changeFrequency: "monthly",
    nav: true,
  },
  {
    path: "/admissions",
    label: "Admissions",
    title: `Admissions ${siteConfig.admissions.session}`,
    description: `Apply online to ${siteConfig.name} for LKG to Grade 8: the admission process, age guide, documents required and the enrolment form.`,
    priority: 0.9,
    changeFrequency: "weekly",
    nav: true,
  },
  {
    path: "/facilities",
    label: "Facilities",
    title: "Campus & Facilities",
    description: `Classrooms, library, play areas, hostel and care at ${siteConfig.name}, Gola — a safe campus for day scholars and residential students.`,
    priority: 0.7,
    changeFrequency: "monthly",
    nav: true,
  },
  {
    path: "/student-life",
    label: "Student Life",
    title: "Student Life, Activities & Events",
    description: `Arts, sports, clubs, festivals and national celebrations — life beyond the classroom at ${siteConfig.name}.`,
    priority: 0.7,
    changeFrequency: "monthly",
    nav: true,
  },
  {
    path: "/gallery",
    label: "Gallery",
    title: "Photo Gallery",
    description: `Photos of the ${siteConfig.name} campus, classrooms, celebrations and cultural programmes.`,
    priority: 0.6,
    changeFrequency: "monthly",
    schemaType: "CollectionPage",
    nav: true,
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact Us",
    description: `Contact ${siteConfig.name} in Gola, Ramgarh — send an enquiry about admissions, the hostel or anything else.`,
    priority: 0.7,
    changeFrequency: "yearly",
    schemaType: "ContactPage",
    nav: true,
  },
  {
    path: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    description: `How ${siteConfig.name} collects, uses and protects the information parents share through this website.`,
    priority: 0.2,
    changeFrequency: "yearly",
    legal: true,
  },
  {
    path: "/terms",
    label: "Terms of Use",
    title: "Terms of Use",
    description: `The terms for using the ${siteConfig.name} website and its online forms.`,
    priority: 0.2,
    changeFrequency: "yearly",
    legal: true,
  },
];

/** Never crawled (robots.txt) */
export const privatePaths = ["/api/"];

const toLink = ({ label, path }) => ({ label, href: path });

export const navigation = {
  /** Header, mobile menu and footer */
  main: siteRoutes.filter((route) => route.nav).map(toLink),
  /** Footer bottom bar */
  legal: siteRoutes.filter((route) => route.legal).map(toLink),
  /** The header's call to action */
  cta: { label: "Apply now", href: "/admissions#apply" },
};
