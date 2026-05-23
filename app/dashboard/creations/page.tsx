import Link from "next/link";
import { redirect } from "next/navigation";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ButtonLink } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function CreationsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "CREATOR") redirect("/dashboard/upgrade");

  const courses = await prisma.course.findMany({
    where: { ownerId: session.id },
    include: { _count: { select: { purchases: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardShell
      user={session}
      title="My creations"
      description="Manage courses you've published on CourseVault."
    >
      <div className="mb-6 flex justify-end">
        <ButtonLink href="/dashboard/creations/new">+ New course</ButtonLink>
      </div>

      {courses.length === 0 ? (
        <Card>
          <CardHeader className="items-center text-center">
            <SquaresFourIcon className="size-12 text-muted-foreground/50" />
            <CardTitle className="mt-4">No courses yet</CardTitle>
            <CardDescription>Create your first course to start selling.</CardDescription>
            <ButtonLink href="/dashboard/creations/new" className="mt-4">
              Create course
            </ButtonLink>
          </CardHeader>
        </Card>
      ) : (
        <ul className="space-y-4">
          {courses.map((c) => (
            <li key={c.id}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                  <div>
                    <CardTitle className="text-lg">
                      <Link
                        href={`/courses/${c.id}`}
                        className="hover:text-primary hover:underline"
                      >
                        {c.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>
                      {formatPrice(c.price)} · {c._count.purchases} sales
                    </CardDescription>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <ButtonLink
                      href={`/dashboard/creations/${c.id}/edit`}
                      variant="outline"
                      size="sm"
                    >
                      Edit
                    </ButtonLink>
                    <ButtonLink href={`/courses/${c.id}`} variant="ghost" size="sm">
                      View
                    </ButtonLink>
                  </div>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </DashboardShell>
  );
}
