"use client";

import { useMemo, useState } from "react";
import FaqAccordion from "@/components/sections/faq/faq-accordion";
import { faqs } from "@/data/faqs";
import { cn } from "@/lib/utils";

export default function FaqFilterable() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? faqs : faqs.filter((f) => f.category === active);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/10 text-muted hover:border-primary/50 hover:text-primary"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="glass-panel px-6">
        <FaqAccordion faqs={filtered} />
      </div>
    </div>
  );
}
