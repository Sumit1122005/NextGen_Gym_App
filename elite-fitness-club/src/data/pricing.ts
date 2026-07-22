export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  featured?: boolean;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For getting your first rep in",
    monthlyPrice: 1999,
    yearlyPrice: 19990,
    features: [
      "Access to gym floor & cardio zone",
      "2 group classes per week",
      "Locker room access",
      "Free fitness assessment",
      "Mobile app access",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    tagline: "Our most popular membership",
    monthlyPrice: 3499,
    yearlyPrice: 34990,
    featured: true,
    features: [
      "Unlimited gym floor & cardio access",
      "Unlimited group classes",
      "1 personal training session / month",
      "Nutrition consultation",
      "Guest passes (2 / month)",
      "Priority class booking",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    tagline: "Full access, zero limits",
    monthlyPrice: 5999,
    yearlyPrice: 59990,
    features: [
      "Everything in Elite",
      "4 personal training sessions / month",
      "Custom nutrition plan",
      "Recovery zone access (sauna, ice bath)",
      "Unlimited guest passes",
      "Dedicated success coach",
    ],
  },
];

export interface PTPackage {
  id: string;
  name: string;
  sessions: number;
  price: number;
  perSession: number;
  description: string;
}

export const ptPackages: PTPackage[] = [
  {
    id: "pt-4",
    name: "Kickstart",
    sessions: 4,
    price: 4800,
    perSession: 1200,
    description: "Perfect for testing 1:1 coaching with a focused monthly block.",
  },
  {
    id: "pt-12",
    name: "Momentum",
    sessions: 12,
    price: 13200,
    perSession: 1100,
    description: "Three months of consistent coaching to build lasting habits.",
  },
  {
    id: "pt-24",
    name: "Transformation",
    sessions: 24,
    price: 24000,
    perSession: 1000,
    description: "Our deepest commitment package for serious body recomposition goals.",
  },
];
