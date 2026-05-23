import { z } from "zod";

/** Shared field schemas */
const email = z
  .string()
  .trim()
  .toLowerCase()
  .email({ error: "Enter a valid email address" })
  .max(255, "Email is too long");

const password = z
  .string({ error: "Password is required" })
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be at most 128 characters");

const name = z
  .string({ error: "Name is required" })
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name must be at most 100 characters");

const title = z
  .string({ error: "Title is required" })
  .trim()
  .min(3, "Title must be at least 3 characters")
  .max(200, "Title must be at most 200 characters");

const description = z
  .string({ error: "Description is required" })
  .trim()
  .min(10, "Description must be at least 10 characters")
  .max(5000, "Description must be at most 5000 characters");

/** Price stored in cents (0 – $1,000,000.00) */
const priceCents = z
  .number({ error: "Price must be a number" })
  .int("Price must be a whole number of cents")
  .min(0, "Price cannot be negative")
  .max(100_000_000, "Price exceeds maximum allowed");

export const cuidSchema = z
  .string({ error: "ID is required" })
  .trim()
  .min(1, "ID is required")
  .regex(/^c[a-z0-9]{20,}$/i, "Invalid ID format");

export const courseIdParamsSchema = z.object({
  id: cuidSchema,
});

// —— Auth ——

export const registerSchema = z.object({
  email,
  name,
  password,
});

export const loginSchema = z.object({
  email,
  password: z
    .string({ error: "Password is required" })
    .min(1, "Password is required")
    .max(128),
});

// —— Courses (API body, cents) ——

export const courseSchema = z.object({
  title,
  description,
  price: priceCents,
});

/** Client form: dollars input → API payload in cents */
export const courseFormSchema = z
  .object({
    title,
    description,
    priceDollars: z.coerce
      .number({ error: "Enter a valid price" })
      .min(0, "Price cannot be negative")
      .max(1_000_000, "Price cannot exceed $1,000,000"),
  })
  .transform(({ title, description, priceDollars }) => ({
    title,
    description,
    price: Math.round(priceDollars * 100),
  }))
  .pipe(courseSchema);

// —— Course list query (GET /api/courses) ——

const emptyToUndefined = (val: unknown) =>
  val === "" || val === null || val === undefined ? undefined : val;

export const courseQuerySchema = z
  .object({
    search: z.preprocess(
      emptyToUndefined,
      z
        .string()
        .trim()
        .min(1, "Search must be at least 1 character")
        .max(100, "Search is too long")
        .optional(),
    ),
    minPrice: z.preprocess(
      emptyToUndefined,
      z.coerce
        .number({ error: "Min price must be a number" })
        .int("Min price must be in cents")
        .min(0, "Min price cannot be negative")
        .optional(),
    ),
    maxPrice: z.preprocess(
      emptyToUndefined,
      z.coerce
        .number({ error: "Max price must be a number" })
        .int("Max price must be in cents")
        .min(0, "Max price cannot be negative")
        .optional(),
    ),
  })
  .refine(
    (data) =>
      data.minPrice === undefined ||
      data.maxPrice === undefined ||
      data.minPrice <= data.maxPrice,
    {
      message: "Min price cannot be greater than max price",
      path: ["minPrice"],
    },
  );

/** Client-side filter form (dollar strings) */
export const courseFilterFormSchema = z.object({
  search: z.string().trim().max(100, "Search is too long"),
  minPrice: z.string().trim(),
  maxPrice: z.string().trim(),
});

/** Convert validated filter form → courseQuerySchema (safe) */
export function courseFilterToQuerySafe(
  filter: z.infer<typeof courseFilterFormSchema>,
) {
  return courseQuerySchema.safeParse({
    search: filter.search.length > 0 ? filter.search : undefined,
    minPrice:
      filter.minPrice.length > 0
        ? Math.round(parseFloat(filter.minPrice) * 100)
        : undefined,
    maxPrice:
      filter.maxPrice.length > 0
        ? Math.round(parseFloat(filter.maxPrice) * 100)
        : undefined,
  });
}

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CourseInput = z.infer<typeof courseSchema>;
export type CourseFormInput = z.input<typeof courseFormSchema>;
export type CourseQueryInput = z.infer<typeof courseQuerySchema>;
