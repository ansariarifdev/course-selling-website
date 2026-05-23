import Link from "next/link";
import { UserIcon } from "@phosphor-icons/react/dist/ssr";
import { formatPrice } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type CourseCardData = {
  id: string;
  title: string;
  description: string;
  price: number;
  owner?: { id: string; name: string; email?: string };
  _count?: { purchases: number };
};

export function CourseCard({ course }: { course: CourseCardData }) {
  return (
    <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
      <div className="h-2 bg-gradient-to-r from-primary/80 via-primary to-chart-2" />
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-2 text-base leading-snug font-semibold">
            {course.title}
          </CardTitle>
          <Badge variant="secondary" className="shrink-0 font-semibold">
            {formatPrice(course.price)}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2 text-sm">
          {course.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pt-0">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <UserIcon className="size-3.5" />
          <span>{course.owner?.name ?? "Creator"}</span>
          {course._count != null && (
            <>
              <span aria-hidden>·</span>
              <span>{course._count.purchases} students</span>
            </>
          )}
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <ButtonLink href={`/courses/${course.id}`} variant="outline" className="w-full">
          View course
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}
