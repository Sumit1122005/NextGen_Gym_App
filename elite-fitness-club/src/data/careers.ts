export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export const jobOpenings: JobOpening[] = [
  {
    id: "1",
    title: "Strength & Conditioning Coach",
    department: "Coaching",
    location: "Indore, MP",
    type: "Full-time",
    description:
      "Lead small-group and 1:1 strength sessions, design progressive programs, and mentor junior coaches on the floor.",
  },
  {
    id: "2",
    title: "Group Fitness Instructor",
    department: "Coaching",
    location: "Indore, MP",
    type: "Full-time",
    description:
      "Deliver high-energy HIIT and metabolic conditioning classes to members of all fitness levels.",
  },
  {
    id: "3",
    title: "Nutrition Coach",
    department: "Wellness",
    location: "Remote / Hybrid",
    type: "Part-time",
    description:
      "Build custom meal plans and run monthly check-ins with members pursuing body composition goals.",
  },
  {
    id: "4",
    title: "Front Desk & Member Experience Associate",
    department: "Operations",
    location: "Indore, MP",
    type: "Full-time",
    description:
      "Be the first face members see. Manage check-ins, tours, and day-to-day front-of-house operations.",
  },
  {
    id: "5",
    title: "Digital Marketing Executive",
    department: "Marketing",
    location: "Hybrid",
    type: "Full-time",
    description:
      "Own social content, campaigns, and community growth across our digital channels.",
  },
];

export const companyValues = [
  {
    id: "1",
    title: "Coach First",
    description:
      "Every hire, from marketing to operations, understands we exist to help members reach their goals.",
  },
  {
    id: "2",
    title: "Evidence Over Ego",
    description:
      "We follow what the research and results show, not what looks good on social media.",
  },
  {
    id: "3",
    title: "Own the Outcome",
    description:
      "We take responsibility for member results and team growth, not just attendance.",
  },
  {
    id: "4",
    title: "Raise the Bar",
    description:
      "We invest in continuous coaching education and never settle for good enough.",
  },
];

export const stats = [
  { id: "1", label: "Active Members", value: 8500, suffix: "+" },
  { id: "2", label: "Expert Trainers", value: 45, suffix: "+" },
  { id: "3", label: "Locations Citywide", value: 6, suffix: "" },
  { id: "4", label: "Years of Excellence", value: 14, suffix: "" },
];
