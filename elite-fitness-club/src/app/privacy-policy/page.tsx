import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import FadeIn from "@/components/shared/fade-in";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read Elite Fitness Club's privacy policy to understand how we collect, use, and protect your data.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "We collect information you provide directly, such as your name, email, phone number, and payment details when you sign up for a membership, book a class, or contact us. We also collect usage data automatically, including pages visited and general device information, to help us improve our website and services.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use collected information to manage your membership, process payments, communicate about classes and bookings, respond to inquiries, and send optional newsletters. We do not sell your personal information to third parties.",
  },
  {
    title: "3. Cookies & Tracking",
    body: "Our website uses cookies to remember your preferences and understand how visitors use our site. You can control cookie settings through your browser at any time.",
  },
  {
    title: "4. Data Sharing",
    body: "We may share information with trusted service providers who help us operate our business, such as payment processors and email service providers, under agreements that require them to protect your data.",
  },
  {
    title: "5. Data Security",
    body: "We use industry-standard safeguards to protect your data against unauthorized access, alteration, or disclosure. No method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "6. Your Rights",
    body: "You may request access to, correction of, or deletion of your personal data at any time by contacting us at hello@elitefitnessclub.example. You may also unsubscribe from marketing emails using the link in any newsletter.",
  },
  {
    title: "7. Children's Privacy",
    body: "Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children.",
  },
  {
    title: "8. Changes To This Policy",
    body: "We may update this privacy policy periodically. Material changes will be posted on this page with an updated effective date.",
  },
  {
    title: "9. Contact Us",
    body: "If you have questions about this privacy policy, please reach out via our contact page or email hello@elitefitnessclub.example.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: June 1, 2026"
        image="https://images.unsplash.com/photo-1521805103424-d8f8430e8933?q=80&w=1600&auto=format&fit=crop"
      />
      <section className="section-container py-24">
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((section, i) => (
            <FadeIn key={section.title} delay={i * 0.03}>
              <h2 className="font-display text-xl font-bold text-foreground">
                {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{section.body}</p>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
