import Link from "next/link";
import { CourseGrid } from "@/components/courses/course-grid";
import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { Features } from "@/components/marketing/features";
import { MarketingHero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { StatsBar } from "@/components/marketing/stats-bar";
import { ButtonLink } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [courses, courseCount, creatorCount, purchaseCount] = await Promise.all([
    prisma.course.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: {
        owner: { select: { id: true, name: true } },
        _count: { select: { purchases: true } },
      },
    }),
    prisma.course.count(),
    prisma.user.count({ where: { role: "CREATOR" } }),
    prisma.purchase.count(),
  ]);

  return (
    <>
      <MarketingHero />
      <StatsBar
        courseCount={courseCount}
        creatorCount={creatorCount}
        purchaseCount={purchaseCount}
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Featured"
              title="Popular courses"
              description={`Explore ${courseCount} courses from ${creatorCount} creators.`}
              align="left"
              className="mb-0"
            />
            <ButtonLink href="/courses" variant="outline" className="shrink-0">
              View all courses
            </ButtonLink>
          </div>

          <div className="mt-10">
            {courses.length > 0 ? (
              <CourseGrid courses={courses} />
            ) : (
              <p className="rounded-xl border border-dashed border-border py-16 text-center text-muted-foreground">
                No courses yet.{" "}
                <Link href="/register" className="font-medium text-primary hover:underline">
                  Be the first creator
                </Link>
              </p>
            )}
          </div>
        </Container>
      </Section>

      <Features />
      <HowItWorks />
      <CtaBanner />
    </>
  );
}
