import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";
import FadeIn from "@/components/shared/fade-in";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <article className="pt-24">
      <div className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
        <Image src={post.image} alt={post.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
      </div>

      <div className="section-container -mt-32 relative">
        <FadeIn className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="eyebrow w-fit">{post.category}</span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted">
            <span>By {post.author}</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
          </div>
        </FadeIn>
      </div>

      <div className="section-container py-16">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-a:text-primary">
            {post.content.map((para, i) => (
              <p key={i} className="mb-6 leading-relaxed text-foreground/85">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="section-container pb-24">
          <div className="mx-auto max-w-3xl border-t border-white/10 pt-10">
            <h2 className="font-display text-xl font-bold">More in {post.category}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="group block overflow-hidden rounded-xl border border-white/10"
                >
                  <div className="relative h-32 w-full">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="33vw"
                    />
                  </div>
                  <p className="p-3 text-sm font-medium leading-snug">{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
