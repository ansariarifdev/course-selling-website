import { compare } from "bcryptjs";
import { cookies } from "next/headers";
import {
  createSessionToken,
  sessionCookieOptions,
  SESSION_COOKIE,
} from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { parseJsonBody } from "@/lib/parse";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await parseJsonBody(request, loginSchema);
  if (!body.ok) return body.response;

  const { email, password } = body.data;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return jsonError("Invalid email or password", 401);
    }

    const valid = await compare(password, user.hashedPassword);
    if (!valid) {
      return jsonError("Invalid email or password", 401);
    }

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
  } catch {
    return jsonError("Login failed", 500);
  }
}
