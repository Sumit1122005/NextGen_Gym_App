"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import SectionHeading from "@/components/shared/section-heading";
import FadeIn from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export default function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="section-container py-24">
      <SectionHeading
        eyebrow="From The Blog"
        title="Training and nutrition, minus the noise"
        description="Practical, coach-written guidance you can actually use in your next session."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {posts.map((post, i) => (
          <FadeIn key={post.id} delay={i * 0.1}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface/50"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="flex items-start gap-1 font-display text-lg font-bold leading-snug">
                  {post.title}
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                  <span>{post.author}</span>
                  <span>&middot;</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12 flex justify-center">
        <Button size="lg" variant="outline" asChild>
          <Link href="/blog">
            Read More Articles <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </FadeIn>
    </section>
  );
}
