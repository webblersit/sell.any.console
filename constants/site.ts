import type {
  Benefit,
  City,
  ConsoleModel,
  FAQItem,
  ProcessStep,
  Testimonial,
  TrustStat,
} from "@/types";

export const SITE = {
  name: "SellAnyConsole",
  tagline: "Sell your console. Instant cash.",
  description:
    "UAE's trusted console buyer. Sell your PS5, PS4 or Xbox in minutes with free home pickup and instant cash payment, anywhere in the UAE.",
  url: "https://sellanyconsole.ae",
  whatsapp: "https://wa.me/971509017033",
  whatsappDisplay: "+971 50 901 7033",
  instagram: "https://instagram.com/sell.any.console",
  email: "hello@sellanyconsole.ae",
  location: "Serving all 7 Emirates, UAE",
};

export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Consoles", href: "#consoles" },
  { label: "Pickup", href: "#pickup" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const CONSOLES: ConsoleModel[] = [
  { id: "ps5-pro", name: "PS5 Pro", brand: "playstation", priceFrom: 1450, tag: "Highest Payout" },
  { id: "ps5", name: "PS5 Disc", brand: "playstation", priceFrom: 1100 },
  { id: "ps5-digital", name: "PS5 Digital", brand: "playstation", priceFrom: 950 },
  { id: "ps4-pro", name: "PS4 Pro", brand: "playstation", priceFrom: 550 },
  { id: "ps4", name: "PS4 Slim", brand: "playstation", priceFrom: 400 },
  { id: "xbox-series-x", name: "Xbox Series X", brand: "xbox", priceFrom: 1050, tag: "In Demand" },
  { id: "xbox-series-s", name: "Xbox Series S", brand: "xbox", priceFrom: 650 },
  { id: "xbox-one-x", name: "Xbox One X", brand: "xbox", priceFrom: 450 },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "step-01",
    index: "01",
    title: "Send Photos",
    description:
      "WhatsApp a few photos of your console, controllers and box. No store visit, no waiting in line — takes under two minutes.",
  },
  {
    id: "step-02",
    index: "02",
    title: "Receive Quote",
    description:
      "Our team values your device against live UAE market rates and replies with a fixed, no-haggle cash offer.",
  },
  {
    id: "step-03",
    index: "03",
    title: "Get Paid",
    description:
      "Accept the offer and we collect from your door, anywhere in the UAE. Cash or instant transfer, before we leave.",
  },
];

export const BENEFITS: Benefit[] = [
  {
    id: "instant-payment",
    title: "Instant Payment",
    description: "Walk away with cash or a confirmed transfer the moment we collect your console.",
    icon: "zap",
  },
  {
    id: "free-pickup",
    title: "Free Home Pickup",
    description: "We come to you — Dubai, Abu Dhabi, Sharjah or anywhere in between, at no cost.",
    icon: "truck",
  },
  {
    id: "best-prices",
    title: "Best Market Prices",
    description: "Quotes benchmarked daily against UAE resale data, so you never leave money behind.",
    icon: "trending-up",
  },
  {
    id: "trusted-buyer",
    title: "Trusted Buyers",
    description: "Hundreds of UAE gamers have sold with us — verified, rated, and easy to reach.",
    icon: "shield-check",
  },
  {
    id: "no-fees",
    title: "Zero Hidden Fees",
    description: "The number we quote is the number you receive. No commission, no deductions.",
    icon: "receipt",
  },
  {
    id: "any-condition",
    title: "Any Condition Accepted",
    description: "Working, faulty, or missing a few parts — send photos and we'll still make an offer.",
    icon: "package-check",
  },
];

export const TRUST_STATS: TrustStat[] = [
  { id: "consoles", value: 1000, suffix: "+", label: "Consoles Bought" },
  { id: "response", value: 10, suffix: " Min", label: "Average Response" },
  { id: "pickup", value: 0, suffix: "Same Day", label: "Pickup Across UAE", prefix: "" },
  { id: "trust", value: 100, suffix: "%", label: "Trusted & Verified" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Hamdan A.",
    location: "Dubai Marina",
    console: "PS5 Pro",
    quote:
      "Messaged on WhatsApp at night, had a quote in nine minutes and cash in hand by lunch the next day. Painless.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Fatima R.",
    location: "Abu Dhabi",
    console: "Xbox Series X",
    quote:
      "Quoted a fair price straightaway and didn't try to talk it down at pickup like the last buyer I used.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Omar S.",
    location: "Sharjah",
    console: "PS4 Pro",
    quote:
      "Console had a scratched lid and I still got a solid offer. Pickup driver arrived right in the window they gave me.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Layla K.",
    location: "Dubai Hills",
    console: "PS5 Digital",
    quote:
      "Easiest sale I've made online. No meetups, no risk, no back and forth. Sending all my old gear here now.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Yousef M.",
    location: "Ras Al Khaimah",
    console: "Xbox Series S",
    quote:
      "Didn't expect pickup to reach RAK the same day, but it did. Paid instantly on collection.",
    rating: 5,
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "f1",
    question: "How fast can I get a quote?",
    answer:
      "Send a few photos over WhatsApp and our team typically replies with a fixed offer in under ten minutes during business hours.",
  },
  {
    id: "f2",
    question: "Do you really come to my door?",
    answer:
      "Yes. Once you accept a quote, we schedule a free pickup at a time that works for you, anywhere across the seven Emirates.",
  },
  {
    id: "f3",
    question: "How do I get paid?",
    answer:
      "You're paid the moment our pickup agent collects your console — by cash on the spot or instant bank transfer, your choice.",
  },
  {
    id: "f4",
    question: "What if my console has scratches or issues?",
    answer:
      "We still want it. Tell us the condition honestly when sending photos and we'll factor it into a fair, adjusted offer.",
  },
  {
    id: "f5",
    question: "Which consoles and accessories do you buy?",
    answer:
      "PS5, PS5 Pro, PS4 family and the full Xbox Series and Xbox One range. Controllers, cables and original boxes can add to your quote.",
  },
  {
    id: "f6",
    question: "Is there any fee or commission?",
    answer:
      "None. The figure in your quote is exactly what you receive — no deductions for pickup, payment processing or anything else.",
  },
];

export const CITIES: City[] = [
  { id: "dubai", name: "Dubai", x: 53, y: 58 },
  { id: "abu-dhabi", name: "Abu Dhabi", x: 28, y: 72 },
  { id: "sharjah", name: "Sharjah", x: 58, y: 50 },
  { id: "ajman", name: "Ajman", x: 60, y: 44 },
  { id: "rak", name: "Ras Al Khaimah", x: 66, y: 18 },
  { id: "fujairah", name: "Fujairah", x: 78, y: 46 },
  { id: "uaq", name: "Umm Al Quwain", x: 63, y: 34 },
];
