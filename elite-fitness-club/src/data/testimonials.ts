export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Kabir Singh",
    role: "Member since 2022",
    quote:
      "Elite Fitness Club rebuilt how I think about training. The coaches actually watch your form instead of just counting reps for you.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=987&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: "2",
    name: "Ananya Reddy",
    role: "Member since 2023",
    quote:
      "I've tried four gyms in this city. None of them had this level of energy in the room, or coaches who remember your goals.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: "3",
    name: "Rahul Nair",
    role: "Member since 2021",
    quote:
      "The Body Recomposition Lab genuinely changed my body in twelve weeks. It's structured, honest, and it works if you show up.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=987&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: "4",
    name: "Priya Malhotra",
    role: "Member since 2023",
    quote:
      "Flow & Recover saved my knees. I train harder everywhere else now because my recovery is finally being taken seriously.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1170&auto=format&fit=crop",
    rating: 4,
  },
  {
    id: "5",
    name: "Aditya Kulkarni",
    role: "Member since 2020",
    quote:
      "The community here holds you accountable in a way an app never could. I haven't missed a week in eight months.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=987&auto=format&fit=crop",
    rating: 5,
  },
];

export interface Transformation {
  id: string;
  name: string;
  duration: string;
  program: string;
  result: string;
  beforeImage: string;
  afterImage: string;
  stat: string;
}

export const transformations: Transformation[] = [
  {
    id: "1",
    name: "Manav Joshi",
    duration: "16 weeks",
    program: "Body Recomposition Lab",
    result: "Lost 14kg of fat while adding visible lean muscle across his frame.",
    beforeImage:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1170&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=1170&auto=format&fit=crop",
    stat: "-14kg fat",
  },
  {
    id: "2",
    name: "Simran Kaur",
    duration: "20 weeks",
    program: "Iron Foundations + Metcon Ignite",
    result: "Went from zero gym experience to deadlifting 1.3x her bodyweight.",
    beforeImage:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1170&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=987&auto=format&fit=crop",
    stat: "1.3x BW deadlift",
  },
  {
    id: "3",
    name: "Farhan Ali",
    duration: "24 weeks",
    program: "Athletic Performance",
    result: "Improved his 40m sprint time by 0.6 seconds ahead of trials.",
    beforeImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1035&auto=format&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=1170&auto=format&fit=crop",
    stat: "-0.6s sprint",
  },
];
