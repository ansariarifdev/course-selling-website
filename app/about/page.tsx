import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { ButtonLink } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about CourseVault — our mission, platform, and how simulated payments work.",
};

export default function AboutPage() {
  return (
    <>
      <Section className="border-b border-border bg-muted/20 pb-12 pt-16">
        <Container>
          <SectionHeader
            eyebrow="About CourseVault"
            title="Education marketplace built for clarity"
            description="We help learners find focused courses and give creators tools to publish, price, and manage their content — without the complexity of a full LMS."
            align="left"
            className="max-w-3xl"
          />
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Our mission</CardTitle>
              <CardDescription>
                Make high-quality learning accessible with transparent pricing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                CourseVault is a demonstration platform showcasing a modern course
                marketplace built with Next.js, Prisma, and PostgreSQL. Learners can
                browse freely, create an account to purchase courses, and access
                everything from a personal dashboard.
              </p>
              <p>
                Creators upgrade their account to publish courses, set prices in US
                dollars, and manage enrollments. Ownership checks ensure only the
                author can edit or delete their content.
              </p>
              <p>
                <strong className="text-foreground">Important:</strong> payments are
                simulated. Clicking &quot;Buy now&quot; runs a demo checkout — no card
                data is collected and no real charges occur.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Platform stack</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Next.js 16 App Router</li>
                <li>React 19 & TypeScript</li>
                <li>Prisma ORM + PostgreSQL</li>
                <li>Tailwind CSS & shadcn/ui</li>
                <li>Framer Motion animations</li>
                <li>Zod request validation</li>
              </ul>
              <ButtonLink href="/courses" className="mt-6 w-full">
                Explore courses
              </ButtonLink>
            </CardContent>
          </Card>
        </Container>
      </Section>

      <HowItWorks />
    </>
  );
}
