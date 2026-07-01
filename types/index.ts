export type ConsoleModel = {
  id: string;
  name: string;
  brand: "playstation" | "xbox";
  priceFrom: number;
  tag?: string;
};

export type ProcessStep = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export type Benefit = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  console: string;
  quote: string;
  rating: number;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type TrustStat = {
  id: string;
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
};

export type City = {
  id: string;
  name: string;
  x: number;
  y: number;
};
