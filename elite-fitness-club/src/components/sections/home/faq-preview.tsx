"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/data/faqs";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FaqPreview() {
  const preview = faqs.slice(0, 6);

  return (
    <section className="section-container py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <SectionHeading
          eyebrow="Good To Know"
          title="Questions members ask before joining"
          description="Can't find what you're looking for? Our team is one message away."
          align="left"
        />

        <FadeIn direction="left">
          <Accordion type="single" collapsible className="glass-panel px-6">
            {preview.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-6 flex justify-start">
            <Button variant="outline" asChild>
              <Link href="/faq">
                View All FAQs <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
