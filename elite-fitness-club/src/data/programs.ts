export interface Program {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  icon: string;
  benefits: string[];
}

export const programs: Program[] = [
  {
    id: "1",
    title: "Iron Foundations",
    slug: "iron-foundations",
    category: "Strength",
    description:
      "A progressive strength program built on the big compound lifts.",
    longDescription:
      "Iron Foundations takes you from your first barbell session to confidently loading real weight. Every week layers in progressive overload while our coaches dial in your form, so strength gains come without shortcuts.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1035&auto=format&fit=crop",
    duration: "8 weeks",
    level: "Beginner",
    icon: "Dumbbell",
    benefits: [
      "Master squat, deadlift, bench & press",
      "Personalized progressive overload plan",
      "Weekly form check-ins with a coach",
      "Mobility work built into every session",
    ],
  },
  {
    id: "2",
    title: "Metcon Ignite",
    slug: "metcon-ignite",
    category: "HIIT",
    description: "High-output metabolic circuits that torch calories fast.",
    longDescription:
      "Metcon Ignite blends kettlebells, sleds, and bodyweight complexes into 45-minute sessions engineered to keep your heart rate climbing. No two workouts repeat, so your body never adapts and plateaus never happen.",
    image:
      "https://images.unsplash.com/photo-1517964603305-3b1a0e0f5c3a?q=80&w=1170&auto=format&fit=crop",
    duration: "6 weeks",
    level: "Intermediate",
    icon: "Flame",
    benefits: [
      "45-minute high-intensity circuits",
      "Fresh programming every session",
      "Real-time heart-rate coaching",
      "Optimized for fat loss and conditioning",
    ],
  },
  {
    id: "3",
    title: "Combat Conditioning",
    slug: "combat-conditioning",
    category: "Boxing",
    description: "Boxing-based conditioning for speed, power, and stress relief.",
    longDescription:
      "Combat Conditioning pairs pad work with footwork drills and explosive conditioning circuits. It's the fastest way to build fight-ready fitness while learning genuine boxing fundamentals.",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1170&auto=format&fit=crop",
    duration: "6 weeks",
    level: "All Levels",
    icon: "Swords",
    benefits: [
      "Learn real boxing fundamentals",
      "Explosive power & footwork drills",
      "Elite calorie burn per session",
      "Stress relief built into the format",
    ],
  },
  {
    id: "4",
    title: "Flow & Recover",
    slug: "flow-recover",
    category: "Yoga",
    description: "Vinyasa flow and deep mobility work for total recovery.",
    longDescription:
      "Flow & Recover is the reset button for lifters and athletes. Guided vinyasa sequences and targeted mobility drills undo the damage of hard training weeks and keep your joints healthy for years of progress.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1170&auto=format&fit=crop",
    duration: "Ongoing",
    level: "All Levels",
    icon: "Wind",
    benefits: [
      "Improve flexibility and joint health",
      "Guided breathwork sessions",
      "Faster recovery between hard sessions",
      "Open studio access, drop in anytime",
    ],
  },
  {
    id: "5",
    title: "Body Recomposition Lab",
    slug: "body-recomposition-lab",
    category: "Transformation",
    description: "A 12-week hybrid program to build muscle and cut fat together.",
    longDescription:
      "The Body Recomposition Lab pairs a structured hypertrophy split with a custom nutrition framework. It's our most requested transformation program, designed for people who want visible results within one quarter.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=987&auto=format&fit=crop",
    duration: "12 weeks",
    level: "Intermediate",
    icon: "Sparkles",
    benefits: [
      "Custom hypertrophy training split",
      "Personalized nutrition framework",
      "Bi-weekly progress photo & measurement check-ins",
      "Direct coach access for accountability",
    ],
  },
  {
    id: "6",
    title: "Athletic Performance",
    slug: "athletic-performance",
    category: "Performance",
    description: "Speed, agility, and power training for competitive athletes.",
    longDescription:
      "Athletic Performance is built for competitors who need to move faster, jump higher, and change direction without hesitation. Programming is periodized around your competitive calendar.",
    image:
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=1170&auto=format&fit=crop",
    duration: "10 weeks",
    level: "Advanced",
    icon: "Zap",
    benefits: [
      "Sport-specific speed & agility drills",
      "Periodized around competition dates",
      "Plyometric power development",
      "Recovery & sleep tracking guidance",
    ],
  },
];
