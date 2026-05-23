import { cookies } from "next/headers";
import {
  createSessionToken,
  getSession,
  sessionCookieOptions,
  SESSION_COOKIE,
} from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  if (session.role === "CREATOR") {
    return jsonError("You are already a creator", 400);
  }

  const user = await prisma.user.update({
    where: { id: session.id },
    data: { role: "CREATOR" },
  });

  const token = await createSessionToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());

  return jsonOk({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
}
