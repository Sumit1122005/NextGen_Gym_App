import Image from "next/image";
import FadeIn from "./fade-in";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
}

export default function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[50vh] items-end overflow-hidden pt-32 pb-16 md:min-h-[60vh]">
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(163,255,18,0.12),transparent_60%)]" />
      <div className="section-container relative">
        <FadeIn className="flex flex-col gap-4">
          <span className="eyebrow w-fit">{eyebrow}</span>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-base text-muted md:text-lg">{description}</p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
