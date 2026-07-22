export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
  experience: string;
  social: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export const trainers: Trainer[] = [
  {
    id: "arjun-mehta",
    name: "Arjun Mehta",
    role: "Head of Strength & Conditioning",
    bio: "Arjun has spent over a decade turning first-timers into lifters who chase PRs for fun. He believes technique beats ego, every single set.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=987&auto=format&fit=crop",
    specialties: ["Powerlifting", "Olympic Lifting", "Mobility"],
    experience: "12 years",
    social: { instagram: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "sara-kapoor",
    name: "Sara Kapoor",
    role: "Lead HIIT & Metabolic Coach",
    bio: "Sara designs metabolic circuits that make an hour feel like ten minutes. Her classes are loud, sweaty, and relentlessly fun.",
    image:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=987&auto=format&fit=crop",
    specialties: ["HIIT", "Metabolic Training", "Nutrition Coaching"],
    experience: "9 years",
    social: { instagram: "#", twitter: "#" },
  },
  {
    id: "vikram-rao",
    name: "Vikram Rao",
    role: "Personal Training Director",
    bio: "Vikram builds programs the way an architect builds buildings: from the foundation up, with a plan for every rep.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1035&auto=format&fit=crop",
    specialties: ["1:1 Coaching", "Body Recomposition", "Injury Recovery"],
    experience: "15 years",
    social: { instagram: "#", linkedin: "#" },
  },
  {
    id: "diya-sen",
    name: "Diya Sen",
    role: "Yoga & Mobility Specialist",
    bio: "Diya bridges the gap between strength and stillness, helping athletes recover as hard as they train.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1170&auto=format&fit=crop",
    specialties: ["Vinyasa Yoga", "Mobility", "Breathwork"],
    experience: "8 years",
    social: { instagram: "#", twitter: "#" },
  },
  {
    id: "rohan-verma",
    name: "Rohan Verma",
    role: "Boxing & Combat Coach",
    bio: "Rohan turns stress into speed. His boxing sessions are the fastest way to burn a bad day off the calendar.",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1035&auto=format&fit=crop",
    specialties: ["Boxing", "Kickboxing", "Conditioning"],
    experience: "11 years",
    social: { instagram: "#" },
  },
  {
    id: "meera-iyer",
    name: "Meera Iyer",
    role: "Nutrition & Wellness Lead",
    bio: "Meera pairs every training block with a nutrition plan that actually fits a real, busy life.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1170&auto=format&fit=crop",
    specialties: ["Sports Nutrition", "Meal Planning", "Habit Coaching"],
    experience: "7 years",
    social: { instagram: "#", linkedin: "#" },
  },
];
