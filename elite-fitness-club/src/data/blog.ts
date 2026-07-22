export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  authorImage: string;
  date: string;
  readTime: string;
  image: string;
}

export const blogCategories = [
  "All",
  "Training",
  "Nutrition",
  "Recovery",
  "Mindset",
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "progressive-overload-explained",
    title: "Progressive Overload, Explained Without the Jargon",
    excerpt:
      "The single most important principle in strength training, broken down into a plan you can actually follow this week.",
    content: [
      "Progressive overload is the simple idea that your muscles adapt to a demand, and stop adapting once that demand stops increasing. If you lift the same weight for the same reps forever, your body has no reason to change.",
      "The good news is you don't need a complex spreadsheet to apply it. Start by tracking three numbers for every major lift: weight, reps, and how hard the last rep felt. Each week, try to nudge one of those numbers up.",
      "Small wins compound. Adding 1kg to your squat every week sounds tiny, but that's 50kg over a year. Consistency beats intensity when it comes to long-term strength.",
    ],
    category: "Training",
    author: "Arjun Mehta",
    authorImage:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=987&auto=format&fit=crop",
    date: "2026-05-12",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1035&auto=format&fit=crop",
  },
  {
    id: "2",
    slug: "protein-timing-myths",
    title: "Protein Timing: What Actually Matters",
    excerpt:
      "The 30-minute anabolic window is mostly a myth. Here's what the research actually says about when to eat.",
    content: [
      "For years, gym culture pushed the idea that you had a tiny window after training to consume protein or lose your gains. Newer research paints a calmer picture.",
      "Total daily protein intake matters far more than precise timing. Spreading intake across three to four meals a day supports muscle protein synthesis just as well as obsessing over the clock post-workout.",
      "That said, if you train fasted or in the evening, having a protein-rich meal within a couple of hours is a sensible, practical habit, just not a magic requirement.",
    ],
    category: "Nutrition",
    author: "Meera Iyer",
    authorImage:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1170&auto=format&fit=crop",
    date: "2026-05-02",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: "3",
    slug: "sleep-and-recovery",
    title: "Why Sleep Is Your Most Underrated Recovery Tool",
    excerpt:
      "You can out-train a bad diet for a while. You can't out-train bad sleep. Here's why.",
    content: [
      "Growth hormone release, muscle repair, and nervous system recovery all peak during deep sleep stages. Cutting sleep short doesn't just make you tired, it blunts the very adaptations you're training for.",
      "Aim for a consistent sleep and wake time, even on weekends. Irregular sleep schedules confuse your circadian rhythm more than short-duration nights occasionally do.",
      "If you're training hard and progress has stalled, check your sleep before you check your program. It's often the missing variable.",
    ],
    category: "Recovery",
    author: "Diya Sen",
    authorImage:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1170&auto=format&fit=crop",
    date: "2026-04-20",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: "4",
    slug: "building-a-training-habit",
    title: "How to Build a Training Habit That Actually Sticks",
    excerpt:
      "Motivation fades. Systems don't. A practical framework for making the gym a non-negotiable part of your week.",
    content: [
      "Relying on motivation is a losing strategy because motivation is a feeling, and feelings are unreliable by nature. Systems and defaults win over the long run.",
      "Start by anchoring your workout to an existing habit, like right after you drop your kids at school, or right before lunch. This removes the decision-making step that often kills consistency.",
      "Track a streak, not a personal record. The goal in month one isn't to lift heavier, it's to simply show up on the days you planned to.",
    ],
    category: "Mindset",
    author: "Vikram Rao",
    authorImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1035&auto=format&fit=crop",
    date: "2026-04-08",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: "5",
    slug: "hiit-vs-steady-state-cardio",
    title: "HIIT vs Steady-State Cardio: Which Should You Choose?",
    excerpt:
      "Both work. The right choice depends on your schedule, joints, and what you actually enjoy doing.",
    content: [
      "HIIT delivers a large metabolic and cardiovascular stimulus in a short window, making it ideal for people short on time. It comes with a higher recovery cost though, and isn't ideal daily.",
      "Steady-state cardio is gentler on the joints and nervous system, and can be done more frequently. It's a strong option for active recovery days between hard strength sessions.",
      "The best cardio plan mixes both: one or two HIIT sessions for efficiency, paired with lower-intensity walks or cycling for volume without burnout.",
    ],
    category: "Training",
    author: "Sara Kapoor",
    authorImage:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=987&auto=format&fit=crop",
    date: "2026-03-28",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1517964603305-3b1a0e0f5c3a?q=80&w=1170&auto=format&fit=crop",
  },
  {
    id: "6",
    slug: "hydration-and-performance",
    title: "The Hydration Habit Most Gym-Goers Get Wrong",
    excerpt:
      "A 2% drop in hydration can measurably hurt strength and endurance output. Here's a simple way to stay ahead of it.",
    content: [
      "Most people only drink water when they're already thirsty, but thirst is a lagging indicator of dehydration, not an early warning system.",
      "A simple, practical target is half your body weight in kilograms, converted to ounces of water, spread across the day, with more added on heavy training days.",
      "Pay attention to urine color as a quick daily check. Pale yellow is the target; darker shades mean it's time to drink more before your next session.",
    ],
    category: "Nutrition",
    author: "Meera Iyer",
    authorImage:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1170&auto=format&fit=crop",
    date: "2026-03-15",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1550345332-09e3ac987658?q=80&w=1170&auto=format&fit=crop",
  },
];
