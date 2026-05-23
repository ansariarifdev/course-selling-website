import Link from "next/link";
import { redirect } from "next/navigation";
import { PackageIcon } from "@phosphor-icons/react/dist/ssr";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ButtonLink } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function PurchasesPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const purchases = await prisma.purchase.findMany({
    where: { userId: session.id },
    include: { course: { include: { owner: { select: { name: true } } } } },
    orderBy: { purchasedAt: "desc" },
  });

  return (
    <DashboardShell
      user={session}
      title="My purchases"
      description="Courses you own — access them anytime from your library."
    >
      {purchases.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center py-12 text-center">
            <PackageIcon className="size-12 text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">You haven&apos;t purchased any courses yet.</p>
            <ButtonLink href="/courses" className="mt-6">
              Browse courses
            </ButtonLink>
          </CardContent>
        </Card>
      ) : (
        <ul className="space-y-4">
          {purchases.map((p) => (
            <li key={p.id}>
              <Card>
                <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
                  <div>
                    <CardTitle className="text-lg">
                      <Link
                        href={`/courses/${p.course.id}`}
                        className="hover:text-primary hover:underline"
                      >
                        {p.course.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>
                      by {p.course.owner.name} · Purchased{" "}
                      {new Date(p.purchasedAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <span className="shrink-0 font-semibold text-primary">
                    {formatPrice(p.course.price)}
                  </span>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </DashboardShell>
  );
}
