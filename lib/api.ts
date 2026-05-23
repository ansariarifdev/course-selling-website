import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import { formatZodErrors } from "@/lib/parse";

export function jsonError(
  message: string,
  status = 400,
  fields?: Record<string, string[]>,
) {
  return NextResponse.json({ error: message, fields }, { status });
}

export function jsonOk<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function handleZodError(error: ZodError) {
  const { message, fields } = formatZodErrors(error);
  return jsonError(message, 400, fields);
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
