import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";

const siteUrl = "https://elitefitnessclub.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/membership",
    "/personal-training",
    "/trainers",
    "/bmi-calculator",
    "/gallery",
    "/testimonials",
    "/pricing",
    "/nutrition",
    "/blog",
    "/faq",
    "/contact",
    "/careers",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
