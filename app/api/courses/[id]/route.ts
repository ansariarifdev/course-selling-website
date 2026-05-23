import { getSession } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { parseJsonBody, parseRouteParams } from "@/lib/parse";
import { prisma } from "@/lib/prisma";
import { courseIdParamsSchema, courseSchema } from "@/lib/validations";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const params = await parseRouteParams(context.params, courseIdParamsSchema);
  if (!params.ok) return params.response;

  const course = await prisma.course.findUnique({
    where: { id: params.data.id },
    include: {
      owner: { select: { id: true, name: true, email: true } },
      _count: { select: { purchases: true } },
    },
  });

  if (!course) return jsonError("Course not found", 404);
  return jsonOk({ course });
}

export async function PUT(request: Request, context: RouteContext) {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);
  if (session.role !== "CREATOR") {
    return jsonError("Only creators can edit courses", 403);
  }

  const params = await parseRouteParams(context.params, courseIdParamsSchema);
  if (!params.ok) return params.response;

  const { id } = params.data;
  const existing = await prisma.course.findUnique({ where: { id } });
  if (!existing) return jsonError("Course not found", 404);
  if (existing.ownerId !== session.id) {
    return jsonError("You can only edit your own courses", 403);
  }

  const body = await parseJsonBody(request, courseSchema);
  if (!body.ok) return body.response;

  try {
    const course = await prisma.course.update({
      where: { id },
      data: body.data,
      include: {
        owner: { select: { id: true, name: true, email: true } },
      },
    });

    return jsonOk({ course });
  } catch {
    return jsonError("Failed to update course", 500);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);
  if (session.role !== "CREATOR") {
    return jsonError("Only creators can delete courses", 403);
  }

  const params = await parseRouteParams(context.params, courseIdParamsSchema);
  if (!params.ok) return params.response;

  const { id } = params.data;
  const existing = await prisma.course.findUnique({ where: { id } });
  if (!existing) return jsonError("Course not found", 404);
  if (existing.ownerId !== session.id) {
    return jsonError("You can only delete your own courses", 403);
  }

  await prisma.course.delete({ where: { id } });
  return jsonOk({ success: true });
}
