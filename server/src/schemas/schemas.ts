import { z } from "zod";

export const imdbIdSchema = z.string()
  .regex(/^tt\d{7,8}$/, "Invalid ID format. Must be 'tt' followed by 7 or 8 digits.");
const searchTypeSchema = z.enum(["movie", "series", "episode"]);
const sortSchema = z.enum(["dateAdded", "title", "year", "rating", "myRating"]);
const orderSchema = z.enum(["asc", "desc"]);
const watchedSchema = z.union([
  z.boolean(),
  z.enum(["true", "false"]).transform((value) => value === "true"),
]);

export const searchQuerySchema = z.object({
  s: z.string().min(1, { message: "Search parameter 's' is required" }),
  page: z.number().int().min(1).max(100).optional(),
  type: searchTypeSchema.optional(),
  y: z.number().int().min(1900).max(new Date().getFullYear()).optional(),
});

export const movieObjectSchema = z.object({
  imdbId: imdbIdSchema,
  myRating: z.number().min(0).max(10).optional().nullable(),
  watched: z.boolean().optional(),
});

export const moviesArraySchema = z
  .array(movieObjectSchema, { message: "Request body must be an array" })
  .min(1);

export const updateMovieObjectSchema = z.object({
  myRating: z.number().min(0).max(10).optional(),
  watched: z.boolean().optional(),
})
.refine((data) => data.myRating !== undefined || data.watched !== undefined,
  { message:"Request must contain myRating or watched"},
);

export const watchlistFilterSchema = z.object({
  sort: sortSchema.optional(),
  order: orderSchema.optional(),
  filter: searchTypeSchema.optional(),
  watched: watchedSchema.optional(),
});

export const comparisionArraySchema = z
  .array(imdbIdSchema, { message: "imdbIds must be an array" })
  .nonempty({ message: "imdbIds array is required" })
  .min(2, { message: "At least 2 movies required for comparison" })
  .max(5, { message: "Maximum 5 movies can be compared at once" })
  .refine((arr) => new Set(arr).size === arr.length, {
    message: "Duplicate imdbIds found. All movies must be unique.",
  });

export const comparisonItemSchema = z.object({
  imdbId: imdbIdSchema,
  title: z.string().min(1),
  year: z.string().optional(),
  type: z.string().optional(),
  poster: z.string().optional(),
});
