import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSession } from "@/lib/auth";
import { UpgradeButton } from "./upgrade-button";

const benefits = [
  "Publish unlimited courses",
  "Set your own prices in USD",
  "Edit and delete your content",
  "Track enrollments per course",
];

export default async function UpgradePage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role === "CREATOR") redirect("/dashboard/creations");

  return (
    <DashboardShell
      user={session}
      title="Become a creator"
      description="Upgrade your account to publish and sell courses on CourseVault."
    >
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle>Creator account</CardTitle>
          <CardDescription>Free upgrade · Simulated payments only</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                {b}
              </li>
            ))}
          </ul>
          <UpgradeButton />
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
