"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Dumbbell, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-grid-pattern bg-[size:64px_64px] opacity-[0.03]" />

      <div className="section-container relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Dumbbell className="h-8 w-8" />
          </span>

          <h1 className="mt-8 font-display text-8xl font-bold leading-none tracking-tight text-gradient md:text-[10rem]">
            404
          </h1>
          <h2 className="mt-4 font-display text-2xl font-bold md:text-3xl">
            Looks like this set got skipped
          </h2>
          <p className="mt-4 max-w-md text-muted">
            The page you're looking for doesn't exist, or it's been moved. Let's get you back on track.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/">
                <Home className="h-4 w-4" /> Back to Home
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">
                <ArrowLeft className="h-4 w-4" /> Contact Support
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
