import { getSession } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  const purchases = await prisma.purchase.findMany({
    where: { userId: session.id },
    include: {
      course: {
        include: { owner: { select: { id: true, name: true } } },
      },
    },
    orderBy: { purchasedAt: "desc" },
  });

  return jsonOk({ purchases });
}
