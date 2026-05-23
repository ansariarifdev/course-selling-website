import { hash } from "bcryptjs";
import { cookies } from "next/headers";
import {
  createSessionToken,
  sessionCookieOptions,
  SESSION_COOKIE,
} from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import { parseJsonBody } from "@/lib/parse";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await parseJsonBody(request, registerSchema);
  if (!body.ok) return body.response;

  const { email, name, password } = body.data;

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return jsonError("An account with this email already exists", 409);
    }

    const hashedPassword = await hash(password, 12);
    const user = await prisma.user.create({
      data: { email, name, hashedPassword },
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
  } catch {
    return jsonError("Registration failed", 500);
  }
}
