import type { IconName, SiteImage } from "./types";

/**
 * CARE SERVICES
 * ⚠️ PLACEHOLDER CONTENT — confirm every service with the business before launch.
 *    Do not add medical, nursing or rehabilitation claims unless verified and licensed.
 *
 * Each service gets its own SEO page at /services/[slug].
 */

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  /** One–two sentence summary for cards. */
  summary: string;
  /** Longer introduction for the service detail page. */
  description: string[];
  /** Bullet points shown with orange check marks. */
  highlights: string[];
  image: SiteImage;
  /** Short SEO description (≈150 characters). */
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "residential-elder-care",
    title: "Residential Elder Care",
    icon: "home",
    summary:
      "A warm, safe and welcoming home where seniors are cared for day and night by a dedicated, compassionate team.",
    description: [
      "Residential care at Everlyvora offers seniors a comfortable home within a caring community. Daily routines are built around each resident's preferences, so life feels familiar, relaxed and personal.",
      "Families can feel at peace knowing their loved one is safe, supported and surrounded by people who genuinely care.",
    ],
    highlights: ["Comfortable, homely living spaces", "Personalised daily routines", "Nutritious meals and refreshments", "A friendly, supportive community"],
    image: {
      src: "/images/services/residential-elder-care.jpg",
      alt: "Caregiver walking alongside a senior resident in a bright living room",
      width: 1200,
      height: 900,
    },
    metaDescription:
      "Residential elder care at Everlyvora — a warm, safe home with personalised daily routines, nutritious meals and a caring community for seniors.",
  },
  {
    slug: "assisted-living",
    title: "Assisted Living",
    icon: "handHeart",
    summary:
      "A safe and supportive environment for seniors who need some help with daily living but still wish to maintain their independence.",
    description: [
      "Assisted living gives residents the right balance of independence and support. Help is always close at hand, while residents continue to enjoy their own routines, interests and privacy.",
      "Support is planned around each person, and adjusted as their needs change over time.",
    ],
    highlights: ["Support that respects independence", "Help with everyday tasks", "Social activities and companionship", "Regular check-ins with families"],
    image: {
      src: "/images/services/assisted-living.jpg",
      alt: "Senior resident chatting with a caregiver beside a sunny window",
      width: 1200,
      height: 900,
    },
    metaDescription:
      "Assisted living at Everlyvora balances independence and support, with help for everyday tasks, companionship and social activities for seniors.",
  },
  {
    slug: "personal-care-assistance",
    title: "Personal Care Assistance",
    icon: "smile",
    summary:
      "Respectful, discreet help with personal care so every resident feels comfortable, confident and cared for.",
    description: [
      "Our team provides gentle, dignified assistance with personal care such as bathing, dressing and grooming — always at the resident's own pace and with their privacy respected.",
      "Every resident is treated as a valued individual, with care tailored to their preferences.",
    ],
    highlights: ["Help with bathing, dressing and grooming", "Privacy and dignity respected", "Care at the resident's own pace", "Consistent, familiar caregivers"],
    image: {
      src: "/images/services/personal-care-assistance.jpg",
      alt: "Caregiver gently helping a senior woman get ready for the day",
      width: 1200,
      height: 900,
    },
    metaDescription:
      "Personal care assistance at Everlyvora — respectful, dignified help with bathing, dressing and grooming, delivered at each resident's own pace.",
  },
  {
    slug: "daily-living-support",
    title: "Daily Living Support",
    icon: "sun",
    summary:
      "Practical everyday support — from meals and housekeeping to mobility help — so residents can focus on enjoying life.",
    description: [
      "Daily living support takes care of the practical details of everyday life. Residents enjoy freshly prepared meals, a clean and tidy home, and help moving around safely whenever it is needed.",
      "With the everyday tasks handled, residents have more time for the people and activities they love.",
    ],
    highlights: ["Freshly prepared meals", "Housekeeping and laundry", "Help moving around safely", "Support with daily schedules"],
    image: {
      src: "/images/services/daily-living-support.jpg",
      alt: "Senior resident enjoying a meal at a dining table",
      width: 1200,
      height: 900,
    },
    metaDescription:
      "Daily living support at Everlyvora: freshly prepared meals, housekeeping, laundry and safe mobility help so seniors can enjoy everyday life.",
  },
  {
    slug: "wellness-and-recreation",
    title: "Wellness & Recreation",
    icon: "sparkles",
    summary:
      "Engaging activities, gentle exercise and social events that keep residents active, connected and inspired.",
    description: [
      "A fulfilling life is about more than care. Our wellness and recreation programme offers a variety of activities that encourage movement, creativity and friendship.",
      "Residents are always welcome to join in, try something new or simply enjoy the company.",
    ],
    highlights: ["Gentle exercise and movement", "Arts, crafts and music", "Social events and celebrations", "Family days and visits"],
    image: {
      src: "/images/services/wellness-and-recreation.jpg",
      alt: "Group of seniors enjoying a lively group activity together",
      width: 1200,
      height: 900,
    },
    metaDescription:
      "Wellness and recreation at Everlyvora — gentle exercise, arts, music and social events that keep seniors active, connected and inspired.",
  },
  {
    slug: "respite-stays",
    title: "Respite & Short Stays",
    icon: "users",
    summary:
      "Short-term stays that give family caregivers a well-earned break while their loved one is cared for in a safe, welcoming setting.",
    description: [
      "Caring for a loved one at home is rewarding, but everyone needs a rest. Short stays at Everlyvora give family caregivers time to recharge, travel or attend to other commitments.",
      "Guests enjoy the same warm welcome, comfortable rooms and activities as our long-term residents.",
    ],
    highlights: ["Flexible short-term stays", "The same care as long-term residents", "Comfortable, furnished rooms", "Peace of mind for families"],
    image: {
      src: "/images/services/respite-stays.jpg",
      alt: "Senior woman smiling with her daughter in a comfortable lounge",
      width: 1200,
      height: 900,
    },
    metaDescription:
      "Respite and short stays at Everlyvora give family caregivers a break while their loved one enjoys a safe, welcoming home and caring support.",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
