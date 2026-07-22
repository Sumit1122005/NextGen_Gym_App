import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import ContactForm from "@/components/sections/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Elite Fitness Club. Book a tour, ask about membership, or reach our team directly.",
};

const contactInfo = [
  { icon: MapPin, label: "Visit Us", value: "AB Road, Indore, Madhya Pradesh 452001" },
  { icon: Phone, label: "Call Us", value: "+91 98765 43210" },
  { icon: Mail, label: "Email Us", value: "hello@elitefitnessclub.example" },
  { icon: Clock, label: "Hours", value: "Mon-Sat 5AM-11PM · Sun 6AM-9PM" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your goals"
        description="Book a free tour, ask about membership, or just say hello. Our team typically replies within one business day."
        image="https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <FadeIn direction="right">
            <SectionHeading
              align="left"
              eyebrow="Get In Touch"
              title="We'd love to hear from you"
              description="Fill out the form or reach us directly using the details below."
            />
            <div className="mt-10 space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-sm text-muted">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 h-64 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Elite Fitness Club location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=75.85%2C22.68%2C75.92%2C22.74&layer=mapnik"
                className="h-full w-full grayscale invert-[0.92] contrast-[0.9]"
                loading="lazy"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
