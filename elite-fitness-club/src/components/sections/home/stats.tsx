import { stats } from "@/data/careers";
import AnimatedCounter from "@/components/shared/animated-counter";
import FadeIn from "@/components/shared/fade-in";

export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-surface/40 py-16">
      <div className="section-container grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <FadeIn key={stat.id} delay={i * 0.1} className="text-center">
            <p className="font-display text-4xl font-bold text-primary md:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-muted md:text-base">{stat.label}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
