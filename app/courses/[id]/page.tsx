import { notFound } from "next/navigation";
import { UserIcon } from "@phosphor-icons/react/dist/ssr";
import { CourseActions } from "./course-actions";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export default async function CourseDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await getSession();

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      owner: { select: { id: true, name: true, email: true } },
      _count: { select: { purchases: true } },
    },
  });

  if (!course) notFound();

  const purchase = session
    ? await prisma.purchase.findUnique({
        where: { userId_courseId: { userId: session.id, courseId: id } },
      })
    : null;

  return (
    <Section className="pt-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <div className="h-2 rounded-t-xl bg-gradient-to-r from-primary to-chart-2" />
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{formatPrice(course.price)}</Badge>
                  <Badge variant="outline">
                    {course._count.purchases} students
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl">{course.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 text-sm">
                  <UserIcon className="size-4" />
                  {course.owner.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Separator className="mb-6" />
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  <p className="whitespace-pre-wrap leading-relaxed">{course.description}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Get this course</CardTitle>
                <CardDescription>
                  One-time purchase · Lifetime access · Simulated payment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-3xl font-semibold">{formatPrice(course.price)}</p>
                <CourseActions
                  courseId={course.id}
                  courseTitle={course.title}
                  price={course.price}
                  isOwner={session?.id === course.ownerId}
                  isPurchased={!!purchase}
                  isLoggedIn={!!session}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
