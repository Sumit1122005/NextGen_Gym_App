import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import FadeIn from "@/components/shared/fade-in";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the terms and conditions governing membership and use of Elite Fitness Club facilities and website.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing our website or purchasing a membership, you agree to be bound by these terms and conditions. If you do not agree, please do not use our services.",
  },
  {
    title: "2. Membership Eligibility",
    body: "Members must be at least 16 years old, or accompanied by a parent or guardian who accepts these terms on their behalf. Certain programs may have additional age or health requirements.",
  },
  {
    title: "3. Health Disclaimer",
    body: "Physical exercise carries inherent risk. Members should consult a physician before beginning any exercise program. Elite Fitness Club is not liable for injuries resulting from improper use of equipment or failure to follow instructor guidance.",
  },
  {
    title: "4. Membership & Billing",
    body: "Memberships are billed monthly or annually as selected at sign-up. Monthly memberships may be cancelled with 30 days' notice. Annual memberships are billed in full and are non-refundable except as required by law.",
  },
  {
    title: "5. Class & Facility Use",
    body: "Members agree to follow posted facility rules, respect staff and other members, and use equipment as instructed. Elite Fitness Club reserves the right to refuse service to anyone violating conduct policies.",
  },
  {
    title: "6. Cancellation & Refunds",
    body: "Membership freezes and cancellations must be submitted through the member app or front desk. Personal training packages are non-refundable once sessions have been booked, but may be rescheduled per policy.",
  },
  {
    title: "7. Intellectual Property",
    body: "All website content, including text, graphics, logos, and program designs, is the property of Elite Fitness Club and may not be reproduced without written permission.",
  },
  {
    title: "8. Limitation of Liability",
    body: "Elite Fitness Club's liability for any claim related to your membership is limited to the amount paid for services in the preceding three months.",
  },
  {
    title: "9. Changes to Terms",
    body: "We may revise these terms at any time. Continued use of our services after changes are posted constitutes acceptance of the revised terms.",
  },
  {
    title: "10. Governing Law",
    body: "These terms are governed by the laws of India, and any disputes will be subject to the exclusive jurisdiction of the courts in Indore, Madhya Pradesh.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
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
