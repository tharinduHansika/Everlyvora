import type { SiteImage } from "./types";

/**
 * BLOG / INSIGHTS
 * ⚠️ SAMPLE ARTICLES — general, non-medical guidance written as starter
 *    content. Review, edit or replace before publishing. Avoid giving
 *    medical advice; recommend speaking to a qualified professional.
 *
 * Each post automatically gets:
 *  - its own page at /blog/[slug]
 *  - Article + BreadcrumbList structured data
 *  - an entry in the XML sitemap
 *
 * Content is written as simple blocks so no extra Markdown/MDX library is needed.
 */

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Family Guidance" | "Senior Wellness" | "Healthy Ageing" | "Sanctuary Updates";
  /** ISO date, e.g. "2026-11-24" */
  publishedAt: string;
  updatedAt?: string;
  author: string;
  readingMinutes: number;
  coverImage: SiteImage;
  content: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-the-right-elder-care-for-your-loved-one",
    title: "Choosing the right elder care for your loved one",
    excerpt:
      "A gentle, practical guide to the questions families can ask when exploring care options for a parent or grandparent.",
    category: "Family Guidance",
    publishedAt: "2026-11-24",
    author: "Everlyvora Team",
    readingMinutes: 5,
    coverImage: {
      src: "/images/blog/choosing-elder-care.jpg",
      alt: "Adult daughter holding her elderly mother's hands",
      width: 1600,
      height: 900,
    },
    content: [
      {
        type: "paragraph",
        text: "Deciding on care for someone you love is one of the most important decisions a family can make. It often comes with mixed emotions — relief, worry, guilt and hope all at once. Taking it step by step can make the process feel far more manageable.",
      },
      { type: "heading", text: "Start with your loved one's needs and wishes" },
      {
        type: "paragraph",
        text: "Before comparing places, take time to understand what kind of support is needed today, and what may be needed in the future. Most importantly, involve your loved one in the conversation wherever possible. Their preferences matter.",
      },
      {
        type: "list",
        items: [
          "Which daily tasks have become difficult?",
          "Do they feel lonely or isolated at home?",
          "What routines, hobbies and foods are important to them?",
          "Are there any health needs a doctor has advised on?",
        ],
      },
      { type: "heading", text: "Visit in person" },
      {
        type: "paragraph",
        text: "A visit tells you things a brochure cannot. Notice how staff speak to residents, how calm and clean the environment feels, and whether residents look comfortable and engaged.",
      },
      { type: "heading", text: "Questions worth asking" },
      {
        type: "list",
        items: [
          "How is a personal care plan created and reviewed?",
          "How do you keep families informed?",
          "What does a typical day look like for residents?",
          "How are meals planned, and can dietary needs be met?",
          "What are the visiting arrangements?",
        ],
      },
      { type: "heading", text: "Trust how it feels" },
      {
        type: "paragraph",
        text: "Alongside the practical checklist, pay attention to your instincts. The right place should feel warm, respectful and welcoming — somewhere you can picture your loved one being happy. If you'd like to talk through your situation, our team is always happy to help.",
      },
    ],
  },
  {
    slug: "simple-ways-to-support-senior-wellbeing",
    title: "Simple ways to support senior wellbeing every day",
    excerpt:
      "Small daily habits — connection, movement, purpose and rest — can make a big difference to how older adults feel.",
    category: "Senior Wellness",
    publishedAt: "2026-11-10",
    author: "Everlyvora Team",
    readingMinutes: 4,
    coverImage: {
      src: "/images/blog/senior-wellbeing.jpg",
      alt: "Senior couple walking together in a sunny park",
      width: 1600,
      height: 900,
    },
    content: [
      {
        type: "paragraph",
        text: "Wellbeing in later life is about much more than physical health. Feeling connected, useful and at ease all play a part. Here are a few simple ideas families and carers can build into everyday life.",
      },
      { type: "heading", text: "Stay connected" },
      {
        type: "paragraph",
        text: "Regular conversation, shared meals and familiar faces help people feel valued. Even a short daily call or a weekly visit can brighten someone's week.",
      },
      { type: "heading", text: "Keep gently active" },
      {
        type: "paragraph",
        text: "Light movement such as short walks, stretching or gardening can lift mood and energy. Always check with a doctor before starting any new exercise routine.",
      },
      { type: "heading", text: "Find a sense of purpose" },
      {
        type: "list",
        items: [
          "Hobbies such as music, reading, crafts or puzzles",
          "Helping with small, meaningful tasks",
          "Sharing stories, recipes and memories with younger family members",
        ],
      },
      { type: "heading", text: "Rest and routine" },
      {
        type: "paragraph",
        text: "A calm, predictable routine with regular meals and good rest helps many older adults feel secure and comfortable. Small, consistent habits often matter most.",
      },
    ],
  },
  {
    slug: "preparing-for-a-move-into-elder-care",
    title: "Preparing for a move into elder care: a family checklist",
    excerpt:
      "Practical tips to help your loved one feel at home from the very first day — from packing favourite belongings to planning visits.",
    category: "Family Guidance",
    publishedAt: "2026-10-28",
    author: "Everlyvora Team",
    readingMinutes: 4,
    coverImage: {
      src: "/images/blog/preparing-for-a-move.jpg",
      alt: "Senior woman unpacking family photographs in a bright room",
      width: 1600,
      height: 900,
    },
    content: [
      {
        type: "paragraph",
        text: "Moving to a new home is a big change at any age. With a little preparation, families can help make the transition smoother, calmer and more positive for everyone.",
      },
      { type: "heading", text: "Before the move" },
      {
        type: "list",
        items: [
          "Talk openly about the move and answer questions honestly",
          "Share your loved one's routines, preferences and favourite foods with the care team",
          "Gather any medical information and documents the care team asks for",
          "Label clothing and personal items",
        ],
      },
      { type: "heading", text: "Make the room feel like home" },
      {
        type: "paragraph",
        text: "Familiar things bring comfort. Photographs, a favourite blanket, a cherished chair or a small plant can make a new room feel personal right away.",
      },
      { type: "heading", text: "The first few weeks" },
      {
        type: "paragraph",
        text: "Everyone settles in at their own pace. Plan regular visits or calls, stay in touch with the care team, and celebrate small moments of comfort and friendship along the way.",
      },
    ],
  },
];

/** Posts sorted newest first. */
export function getAllPosts() {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
