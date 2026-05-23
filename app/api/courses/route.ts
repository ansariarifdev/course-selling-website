import { getSession } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { parseJsonBody, parseSearchParams } from "@/lib/parse";
import { prisma } from "@/lib/prisma";
import { courseQuerySchema, courseSchema } from "@/lib/validations";

export async function GET(request: Request) {
  const query = parseSearchParams(request, courseQuerySchema);
  if (!query.ok) return query.response;

  const { search, minPrice, maxPrice } = query.data;

  const courses = await prisma.course.findMany({
    where: {
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(minPrice !== undefined || maxPrice !== undefined
        ? {
            price: {
              ...(minPrice !== undefined ? { gte: minPrice } : {}),
              ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
            },
          }
        : {}),
    },
    include: {
      owner: { select: { id: true, name: true, email: true } },
      _count: { select: { purchases: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return jsonOk({ courses });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);
  if (session.role !== "CREATOR") {
    return jsonError("Only creators can create courses", 403);
  }

  const body = await parseJsonBody(request, courseSchema);
  if (!body.ok) return body.response;

  try {
    const course = await prisma.course.create({
      data: {
        ...body.data,
        ownerId: session.id,
      },
      include: {
        owner: { select: { id: true, name: true, email: true } },
      },
    });

    return jsonOk({ course }, 201);
  } catch {
    return jsonError("Failed to create course", 500);
  }
}
