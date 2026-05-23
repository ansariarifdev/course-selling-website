"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon, PlayCircleIcon } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { fadeIn, slideUp } from "@/lib/motions";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function MarketingHero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 via-background to-background">
      <Container className="relative py-20 sm:py-28 lg:py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={reduced ? fadeIn : slideUp}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
            Expert-led courses · Simulated checkout demo
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Learn skills that move your career forward
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            CourseVault connects you with creators who teach practical topics — from
            full-stack development to design systems. Purchase once, access forever.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/courses" size="lg">
              Browse courses
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href="/about" size="lg" variant="outline">
              <PlayCircleIcon className="size-4" />
              How it works
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
