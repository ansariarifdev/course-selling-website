import { notFound, redirect } from "next/navigation";
import { CourseForm } from "@/components/forms/course-form";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export default async function EditCoursePage({ params }: Props) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "CREATOR") redirect("/dashboard/upgrade");

  const course = await prisma.course.findUnique({ where: { id } });
  if (!course || course.ownerId !== session.id) notFound();

  return (
    <DashboardShell user={session} title="Edit course" description={`Update "${course.title}"`}>
      <CourseForm
        courseId={course.id}
        initial={{
          title: course.title,
          description: course.description,
          price: course.price,
        }}
      />
    </DashboardShell>
  );
}
