export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: "1",
    category: "Membership",
    question: "Do I need to sign a long-term contract?",
    answer:
      "No. All our memberships are month-to-month with no lock-in period, except discounted annual plans which are billed yearly in exchange for the lower rate. You can pause or cancel a monthly plan anytime from your account.",
  },
  {
    id: "2",
    category: "Membership",
    question: "Can I freeze my membership if I travel?",
    answer:
      "Yes, every plan includes up to 30 days of complimentary freeze time per year. Additional freeze days can be added for a small fee.",
  },
  {
    id: "3",
    category: "Training",
    question: "Do I need experience to join group classes?",
    answer:
      "Not at all. Every class is coached with scalable options, so first-timers and advanced members train side by side safely and effectively.",
  },
  {
    id: "4",
    category: "Training",
    question: "How do personal training sessions work?",
    answer:
      "After a free consultation, you're matched with a coach based on your goals and schedule. Sessions are booked directly through the app and can be rescheduled up to 12 hours in advance.",
  },
  {
    id: "5",
    category: "Facilities",
    question: "What are your operating hours?",
    answer:
      "Our main facility is open Monday to Saturday, 5:00 AM to 11:00 PM, and Sunday 6:00 AM to 9:00 PM. Select locations offer 24-hour access for Platinum members.",
  },
  {
    id: "6",
    category: "Facilities",
    question: "Is parking available on-site?",
    answer:
      "Yes, all our locations offer complimentary parking for members, with dedicated two-wheeler and bicycle stands as well.",
  },
  {
    id: "7",
    category: "Billing",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, UPI, and net banking. Auto-pay can be set up for uninterrupted monthly billing.",
  },
  {
    id: "8",
    category: "Billing",
    question: "Is there a joining fee?",
    answer:
      "A one-time joining fee applies to new memberships, which is waived during select seasonal promotions. Ask our front desk team about current offers.",
  },
];
