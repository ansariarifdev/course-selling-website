import { getSession } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  if (session.role !== "CREATOR") {
    return jsonOk({ courses: [] });
  }

  const courses = await prisma.course.findMany({
    where: { ownerId: session.id },
    include: {
      _count: { select: { purchases: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return jsonOk({ courses });
}
