import type { ZodError, ZodType } from "zod";
import { formatZodErrors } from "@/lib/parse";
import {
  courseFilterFormSchema,
  courseFilterToQuerySafe,
  type CourseQueryInput,
} from "@/lib/validations";

export type ClientValidationResult<T> =
  | { success: true; data: T }
  | { success: false; message: string; fields: Record<string, string[]> };

export function validateClient<T extends ZodType>(
  schema: T,
  input: unknown,
): ClientValidationResult<import("zod").infer<T>> {
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    const { message, fields } = formatZodErrors(parsed.error);
    return { success: false, message, fields };
  }

  return { success: true, data: parsed.data };
}

/** Validate course browse filters (form strings → query in cents) */
export function validateCourseFilter(input: {
  search: string;
  minPrice: string;
  maxPrice: string;
}): ClientValidationResult<CourseQueryInput> {
  const form = courseFilterFormSchema.safeParse(input);
  if (!form.success) {
    const { message, fields } = formatZodErrors(form.error);
    return { success: false, message, fields };
  }

  const query = courseFilterToQuerySafe(form.data);
  if (!query.success) {
    const { message, fields } = formatZodErrors(query.error);
    return { success: false, message, fields };
  }

  return { success: true, data: query.data };
}

export function toastZodError(error: ZodError) {
  return error.issues[0]?.message ?? "Validation failed";
}
