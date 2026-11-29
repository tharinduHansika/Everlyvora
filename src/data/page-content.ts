import type { SiteImage } from "./types";

/**
 * PAGE COPY & IMAGES
 * All headings, intro text and page-level images live here so content can be
 * edited without touching any component.
 * ⚠️ Marketing copy is PLACEHOLDER wording — review with the business.
 */

const img = (src: string, alt: string, width: number, height: number): SiteImage => ({ src, alt, width, height });

/* ───────────────────────────── HOME ───────────────────────────── */
export const homeContent = {
  seo: {
    title: "Everlyvora Elder Care Sanctuary | Compassionate Care for Seniors",
    description:
      "Everlyvora Elder Care Sanctuary provides compassionate, personalised elder care in a warm and safe home. Explore our services and arrange a visit.",
  },
  hero: {
    // The badge links to the newest blog post automatically.
    badgeCta: "Read more",
    title: "Exceptional Living. Thoughtful Care.",
    text: "Everlyvora Residences is a proposed premium senior-living residence in Sri Lanka.",
    primaryCta: { label: "Contact us", href: "/contact" },
    secondaryCta: { label: "Schedule a visit", href: "/contact?inquiry=visit" },
    image: img("/images/home/hero.jpg", "Elderly couple smiling warmly at each other", 1920, 1280),
    // Slugs from src/data/services.ts shown as glass cards on the hero
    featuredServices: ["residential-elder-care", "assisted-living"],
  },
  about: {
    eyebrow: "About us",
    title: "Compassionate care that enhances the lives of seniors.",
    text: "Our mission is to offer personalised care that fosters comfort, dignity and independence, while giving families peace of mind.",
    cardText:
      "With a caring, dedicated team, we offer residential care, assisted living, personal care and daily living support in a warm, homely sanctuary.",
    cta: { label: "About Everlyvora", href: "/about" },
    avatars: [
      img("/images/home/avatar-1.jpg", "Everlyvora team member", 160, 200),
      img("/images/home/avatar-2.jpg", "Everlyvora team member", 160, 200),
      img("/images/home/avatar-3.jpg", "Everlyvora team member", 160, 200),
    ],
    image: img("/images/home/about-portrait.jpg", "Smiling senior man portrait", 1200, 900),
  },
  services: {
    eyebrow: "Services",
    title: "Services tailored to meet the unique needs of each senior.",
    text: "Our team is dedicated to providing compassionate care that promotes comfort, dignity and independence.",
    // Number of services shown on the home page
    limit: 3,
    cta: { label: "All services", href: "/services" },
  },
  values: {
    eyebrow: "Our values",
    title: "Our values guide everything we do",
    text: "From the care we provide to the relationships we build.",
  },
  marquee: {
    phrases: ["Compassionate care, every day", "Enhancing comfort and dignity", "A sanctuary to call home", "Peace of mind for families"],
    images: [
      img("/images/home/marquee-1.jpg", "", 300, 140),
      img("/images/home/marquee-2.jpg", "", 300, 140),
      img("/images/home/marquee-3.jpg", "", 300, 140),
      img("/images/home/marquee-4.jpg", "", 300, 140),
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "What our families say",
  },
  principles: {
    eyebrow: "Our principles",
    title: "These principles drive us to offer exceptional, compassionate service that enhances the lives of seniors",
    cta: { label: "About Everlyvora", href: "/about" },
    image: img("/images/home/principles.jpg", "Smiling senior man outdoors in warm light", 1920, 1100),
  },
  team: {
    eyebrow: "Our team",
    title: "Our team is dedicated to providing compassionate care and support to every senior.",
  },
};

/* ──────────────────────────── SHARED CTA ──────────────────────────── */
export const ctaContent = {
  title: "Get started with care today!",
  text: "Whether you're exploring care options for a loved one or need assistance with any questions, we're here to help.",
  primaryCta: { label: "Contact us", href: "/contact" },
  secondaryCta: { label: "Schedule a visit", href: "/contact?inquiry=visit" },
};

/* ───────────────────────────── ABOUT ───────────────────────────── */
export const aboutContent = {
  seo: {
    title: "About Us",
    description:
      "Learn about Everlyvora Elder Care Sanctuary — our mission, values and philosophy of compassionate, dignified elder care.",
  },
  hero: {
    eyebrow: "About us",
    title: "Compassionate care, tailored to every senior's needs",
    text: "At Everlyvora, we're dedicated to providing exceptional care that supports your loved ones in living with dignity, comfort and independence.",
    image: img("/images/about/hero.jpg", "Senior man looking thoughtfully into the distance", 1920, 760),
    overlayText: "Our caring team is here to ensure the highest quality of care, every step of the way.",
    // ⚠️ TODO: VERIFY — replace "TBC" with real, provable figures (or remove items).
    stats: [
      { value: "TBC", label: "Seniors served" },
      { value: "TBC", label: "Years of experience" },
      { value: "TBC", label: "Family satisfaction" },
      { value: "100%", label: "Personalised care plans" },
    ],
  },
  mission: {
    eyebrow: "Our mission",
    title: "Caring beyond limits",
    text: "At Everlyvora, our mission is more than words — it's the foundation of everything we do.",
  },
  features: [
    {
      title: "Enriching Lives",
      text: "Our mission goes beyond care — it's about enriching lives and creating meaningful experiences. We focus on:",
      points: ["Engaging activities", "Strong community", "Holistic support"],
      cta: { label: "Explore activities", href: "/care-wellbeing" },
      image: img("/images/about/enriching-lives.jpg", "Two senior women sharing a cheerful moment outdoors", 1200, 760),
    },
    {
      title: "Living Options",
      text: "We offer a range of care options thoughtfully designed to meet the unique needs and preferences of every senior:",
      points: ["Residential care", "Assisted living", "Respite & short stays"],
      cta: { label: "Explore our services", href: "/services" },
      image: img("/images/about/living-options.jpg", "Senior couple relaxing together at home", 1200, 760),
    },
  ],
  whyChoose: {
    eyebrow: "Why choose us",
    title: "Your trusted partner in compassionate care",
    text: "We prioritise dignity, comfort and personalised attention, ensuring every senior feels valued and supported in a warm, welcoming environment.",
    cards: [
      {
        title: "Personalised care plans tailored to the unique preferences and needs of every resident",
        text: "We provide tailored care that respects individual preferences, fostering comfort, independence and peace of mind for residents and families.",
      },
      {
        title: "A vibrant, supportive community with enriching amenities and daily activities",
        text: "Our welcoming environment helps residents feel connected and fulfilled, with enriching programmes and comfortable spaces to call home.",
      },
    ],
    image: img("/images/about/why-choose.jpg", "Senior couple laughing together", 800, 900),
  },
  servicesTeaser: {
    eyebrow: "Our services",
    title: "Tailored care, every step of the way",
    cta: { label: "All services", href: "/services" },
  },
  activitiesTeaser: {
    eyebrow: "Care & wellbeing",
    title: "Our activities are designed to inspire joy and foster connection for every senior",
    cta: { label: "See all activities", href: "/care-wellbeing" },
  },
};

/* ──────────────────────────── SERVICES ──────────────────────────── */
export const servicesContent = {
  seo: {
    title: "Our Services",
    description:
      "Explore Everlyvora's elder care services — residential care, assisted living, personal care, daily living support, wellness activities and respite stays.",
  },
  hero: {
    eyebrow: "Services",
    title: "Comprehensive care services for every stage of life",
    text: "Explore our range of personalised services designed to enhance wellbeing, promote independence and create a fulfilling lifestyle for every resident.",
    image: img("/images/services/hero.jpg", "Two senior women smiling together outdoors", 1920, 760),
  },
  grid: {
    eyebrow: "Services",
    title: "Services tailored to meet the unique needs of each senior.",
    text: "Our team is dedicated to providing compassionate care that promotes comfort, dignity and independence.",
  },
  faq: {
    eyebrow: "FAQs",
    title: "Answers to common questions about Everlyvora",
    text: "Find clear and helpful answers to the most common questions about our care, services and living environment.",
  },
};

/* ─────────────────────────── FACILITIES ─────────────────────────── */
export const facilitiesContent = {
  seo: {
    title: "Our Facilities",
    description:
      "Discover Everlyvora's living environment — comfortable bedrooms, dining and lounge areas, peaceful gardens, recreation spaces and accessible design.",
  },
  hero: {
    eyebrow: "Facilities",
    title: "Discover a place to call home",
    text: "Explore the comfortable, thoughtfully designed spaces where our residents live, relax and enjoy life together.",
    image: img("/images/facilities/hero.jpg", "Seniors enjoying a card game together in a lounge", 1920, 760),
  },
  grid: {
    eyebrow: "Our spaces",
    title: "Spaces designed for comfort and connection",
    text: "Every space is designed to offer comfort, dignity and a true sense of home.",
    cardCta: { label: "Arrange a visit", href: "/contact?inquiry=visit" },
  },
  gallery: {
    eyebrow: "Gallery",
    title: "A glimpse into life at Everlyvora",
    cta: { label: "View full gallery", href: "/gallery" },
  },
};

/* ───────────────────────── CARE & WELLBEING ───────────────────────── */
export const wellbeingContent = {
  seo: {
    title: "Care & Wellbeing Activities",
    description:
      "Activities at Everlyvora Elder Care Sanctuary — music, gardening, gentle movement, arts and celebrations that bring joy and connection.",
  },
  hero: {
    eyebrow: "Care & wellbeing",
    title: "Meaningful moments that bring joy every day",
    text: "A caring home is also a lively one. Discover the activities that help our residents stay active, creative and connected.",
    image: img("/images/activities/hero.jpg", "Group of smiling seniors having fun together", 1920, 760),
  },
  list: {
    eyebrow: "Activities",
    title: "Engage, Connect, Enjoy",
    text: "Discover meaningful moments and connections through enriching activities designed to bring joy, wellness and togetherness.",
    cardCta: "Ask about this",
    initialMobileCount: 4,
  },
};

/* ───────────────────────────── GALLERY ───────────────────────────── */
export const galleryContent = {
  seo: {
    title: "Gallery",
    description:
      "Photo gallery of Everlyvora Elder Care Sanctuary — our home, accommodation, common areas, gardens and resident activities.",
  },
  hero: {
    eyebrow: "Gallery",
    title: "Life at Everlyvora, in pictures",
    text: "Take a look around our sanctuary — from comfortable rooms and peaceful gardens to the everyday moments our residents enjoy.",
  },
};

/* ────────────────────────────── BLOG ────────────────────────────── */
export const blogContent = {
  seo: {
    title: "Blog & Insights",
    description:
      "Elder care guidance, senior wellness ideas, family advice and news from Everlyvora Elder Care Sanctuary.",
  },
  hero: {
    eyebrow: "Insights",
    title: "Guidance and stories for families and carers",
    text: "Helpful articles on elder care, healthy ageing and family support — plus news from our sanctuary.",
  },
};

/* ───────────────────────────── CONTACT ───────────────────────────── */
export const contactContent = {
  seo: {
    title: "Contact Us",
    description:
      "Contact Everlyvora Elder Care Sanctuary by phone, WhatsApp, email or our inquiry form. We're here to answer your questions and arrange a visit.",
  },
  hero: {
    eyebrow: "Contact us",
    title: "We're here to answer your questions and help you find the best care for your loved one.",
    text: "Reach out today, and let us guide you through your options.",
  },
  form: {
    eyebrow: "Get in touch",
    title: "Let's start the journey to exceptional care together",
    text: "Connect with us to explore our care options, schedule a visit, or discuss how we can support your loved one's unique needs.",
    submitLabel: "Let's get started",
  },
  visit: {
    eyebrow: "Visit us",
    title: "Find the sanctuary",
    whatsappLabel: "Chat on WhatsApp",
    directionsLabel: "Get directions",
  },
};

/* ───────────────────────── PRIVACY & 404 ───────────────────────── */
export const privacyContent = {
  seo: {
    title: "Privacy Policy",
    description: "How Everlyvora Elder Care Sanctuary collects, uses and protects personal information shared through this website.",
  },
  lastUpdated: "2026-11-24",
};

export const notFoundContent = {
  title: "We couldn't find that page",
  text: "The page you're looking for may have moved or no longer exists. Let's get you back on track.",
};
