export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1170&auto=format&fit=crop",
    alt: "Members training on the gym floor",
    category: "Gym Floor",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1074&auto=format&fit=crop",
    alt: "Group HIIT class in session",
    category: "Classes",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1035&auto=format&fit=crop",
    alt: "Trainer spotting a barbell squat",
    category: "Training",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1170&auto=format&fit=crop",
    alt: "Boxing coaching session",
    category: "Training",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=987&auto=format&fit=crop",
    alt: "Member deadlifting with focus",
    category: "Gym Floor",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1170&auto=format&fit=crop",
    alt: "Yoga and mobility class",
    category: "Classes",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=1170&auto=format&fit=crop",
    alt: "Member celebrating a personal record",
    category: "Community",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1170&auto=format&fit=crop",
    alt: "Kettlebell training session",
    category: "Training",
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1549060279-7e168fce495a?q=80&w=1170&auto=format&fit=crop",
    alt: "Gym interior with premium equipment",
    category: "Gym Floor",
  },
  {
    id: "10",
    src: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=1170&auto=format&fit=crop",
    alt: "Athletic performance training drill",
    category: "Training",
  },
  {
    id: "11",
    src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1170&auto=format&fit=crop",
    alt: "Group members celebrating together",
    category: "Community",
  },
  {
    id: "12",
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1170&auto=format&fit=crop",
    alt: "Member on rowing machine during class",
    category: "Classes",
  },
];

export const galleryCategories = [
  "All",
  "Gym Floor",
  "Classes",
  "Training",
  "Community",
];
