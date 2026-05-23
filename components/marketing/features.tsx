"use client";

import {
  CreditCardIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { MotionItem, MotionSection } from "@/components/motion/motion-section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: GraduationCapIcon,
    title: "Quality-first curriculum",
    description:
      "Every course is structured with clear outcomes, projects, and downloadable resources.",
  },
  {
    icon: CreditCardIcon,
    title: "Simple one-time pricing",
    description:
      "No subscriptions. Pay once per course. This demo uses simulated checkout only.",
  },
  {
    icon: UsersThreeIcon,
    title: "Creator marketplace",
    description:
      "Instructors publish courses, set prices in USD, and track enrollments from a dashboard.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Secure accounts",
    description:
      "Email/password auth with role-based access for learners and course creators.",
  },
];

export function Features() {
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="Why CourseVault"
          title="Everything you need to learn and teach"
          description="A complete platform for discovering courses, managing purchases, and publishing content."
        />
        <MotionSection stagger className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <MotionItem key={feature.title}>
                <Card className="h-full border-border/80">
                  <CardHeader>
                    <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" weight="duotone" />
                    </span>
                    <CardTitle className="text-base font-semibold">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </MotionItem>
            );
          })}
        </MotionSection>
      </Container>
    </Section>
  );
}
