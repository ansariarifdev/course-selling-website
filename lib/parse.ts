import { NextResponse } from "next/server";
import { z, type ZodError, type ZodType } from "zod";
import { handleZodError, jsonError } from "@/lib/api";

export type ParseFailure = { ok: false; response: NextResponse };
export type ParseSuccess<T> = { ok: true; data: T };

export function formatZodErrors(error: ZodError) {
  const fields: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_form";
    if (!fields[key]) fields[key] = [];
    fields[key].push(issue.message);
  }

  const message = error.issues.map((i) => i.message).join(". ");

  return { message, fields };
}

/** First validation error message for toasts */
export function firstZodError(error: ZodError): string {
  return error.issues[0]?.message ?? "Validation failed";
}

export async function parseJsonBody<T extends ZodType>(
  request: Request,
  schema: T,
): Promise<ParseSuccess<z.infer<T>> | ParseFailure> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return { ok: false, response: jsonError("Request body must be valid JSON", 400) };
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, response: handleZodError(parsed.error) };
  }

  return { ok: true, data: parsed.data };
}

export async function parseRouteParams<T extends ZodType>(
  params: Promise<unknown>,
  schema: T,
): Promise<ParseSuccess<z.infer<T>> | ParseFailure> {
  const raw = await params;
  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    return { ok: false, response: handleZodError(parsed.error) };
  }

  return { ok: true, data: parsed.data };
}

export function parseSearchParams<T extends ZodType>(
  request: Request,
  schema: T,
): ParseSuccess<z.infer<T>> | ParseFailure {
  const { searchParams } = new URL(request.url);
  const raw: Record<string, string | undefined> = {};

  searchParams.forEach((value, key) => {
    raw[key] = value;
  });

  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    return { ok: false, response: handleZodError(parsed.error) };
  }

  return { ok: true, data: parsed.data };
}
