/**
 * FREQUENTLY ASKED QUESTIONS
 * ⚠️ PLACEHOLDER ANSWERS — review with the business. Answers deliberately avoid
 *    specific numbers, prices or medical claims until they are confirmed.
 *    These also generate FAQPage structured data on the Services page.
 */

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What types of care do you offer?",
    answer:
      "We offer residential elder care, assisted living, personal care assistance, daily living support, wellness and recreation, and short respite stays. Visit our Services page for details, or contact us to talk through your loved one's needs.",
  },
  {
    question: "How do I know which option is right for my loved one?",
    answer:
      "Every senior is different. We recommend arranging a visit and a conversation with our team — we'll listen to your family's situation and help you understand which option would suit your loved one best.",
  },
  {
    question: "What activities do you offer residents?",
    answer:
      "Residents can enjoy a variety of social, creative and wellness activities. See our Care & Wellbeing page for examples, and ask us for the current activity schedule.",
  },
  {
    question: "Can family members visit or join activities?",
    answer:
      "Families are an important part of life at Everlyvora and are warmly welcomed. Please contact us for current visiting arrangements.",
  },
  {
    question: "How are meals provided, and can dietary needs be accommodated?",
    answer:
      "Residents enjoy freshly prepared meals in our dining room. Please let us know about any dietary preferences or requirements so we can discuss how we can accommodate them.",
  },
  {
    question: "How can I arrange a visit?",
    answer:
      "You can call us, send a WhatsApp message or use the inquiry form on our Contact page. We'll get back to you to arrange a convenient time.",
  },
  {
    question: "What does it cost?",
    answer:
      "Costs depend on the type of care and accommodation required. Contact us for a personalised discussion and an accurate quotation.",
  },
  {
    question: "What makes Everlyvora different?",
    answer:
      "We focus on creating a genuine sanctuary — a calm, homely environment where every resident is known as an individual and treated with dignity, warmth and respect.",
  },
];
