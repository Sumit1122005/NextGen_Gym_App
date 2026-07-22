"use client";

import { useState } from "react";
import Link from "next/link";
import { Dumbbell, Instagram, Twitter, Youtube, Facebook, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
  Explore: [
    { label: "About Us", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Trainers", href: "/trainers" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
  ],
  Membership: [
    { label: "Pricing", href: "/pricing" },
    { label: "Membership Plans", href: "/membership" },
    { label: "Personal Training", href: "/personal-training" },
    { label: "Nutrition", href: "/nutrition" },
    { label: "BMI Calculator", href: "/bmi-calculator" },
  ],
  Company: [
    { label: "Careers", href: "/careers" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Testimonials", href: "/testimonials" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-surface">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="section-container relative py-16">
        <div className="mb-16 grid gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Get training tips in your inbox
            </h3>
            <p className="mt-2 text-muted">
              One email a week. Programming insights, nutrition tips, and member stories. No spam, ever.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              className="flex-1"
            />
            <Button type="submit" className="shrink-0">
              {submitted ? "Subscribed!" : "Subscribe"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Dumbbell className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold">
                ELITE<span className="text-primary">.</span>FITNESS
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A premium fitness club built for people who train with purpose. Strength, conditioning, recovery, and community, all under one roof.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                {title}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 text-sm text-muted sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>AB Road, Indore, Madhya Pradesh</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            <span>hello@elitefitnessclub.example</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Elite Fitness Club. All rights reserved.</p>
          <p>Designed for a stronger version of you.</p>
        </div>
      </div>
    </footer>
  );
}
