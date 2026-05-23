import { getSession } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { parseRouteParams } from "@/lib/parse";
import { prisma } from "@/lib/prisma";
import { courseIdParamsSchema } from "@/lib/validations";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  const params = await parseRouteParams(context.params, courseIdParamsSchema);
  if (!params.ok) return params.response;

  const { id: courseId } = params.data;

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) return jsonError("Course not found", 404);
  if (course.ownerId === session.id) {
    return jsonError("You cannot purchase your own course", 400);
  }

  const existingPurchase = await prisma.purchase.findUnique({
    where: {
      userId_courseId: { userId: session.id, courseId },
    },
  });

  if (existingPurchase) {
    return jsonError("You have already purchased this course", 409);
  }

  const purchase = await prisma.purchase.create({
    data: { userId: session.id, courseId },
    include: {
      course: {
        include: { owner: { select: { id: true, name: true } } },
      },
    },
  });

  return jsonOk({ purchase }, 201);
}
