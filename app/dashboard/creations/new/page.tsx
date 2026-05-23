import { redirect } from "next/navigation";
import { CourseForm } from "@/components/forms/course-form";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";

export default async function NewCoursePage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "CREATOR") redirect("/dashboard/upgrade");

  return (
    <DashboardShell user={session} title="Create course" description="Add a new course to your catalog.">
      <CourseForm />
    </DashboardShell>
  );
}
