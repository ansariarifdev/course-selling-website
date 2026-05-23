"use client";

import { CourseCard, type CourseCardData } from "./course-card";
import { MotionItem, MotionSection } from "@/components/motion/motion-section";

export function CourseGrid({ courses }: { courses: CourseCardData[] }) {
  return (
    <MotionSection stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <MotionItem key={course.id}>
          <CourseCard course={course} />
        </MotionItem>
      ))}
    </MotionSection>
  );
}
