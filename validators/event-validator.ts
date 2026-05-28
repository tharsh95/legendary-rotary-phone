import { z } from "zod";

export const createEventSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters").max(255),
    description: z.string().min(10, "Description must be at least 10 characters"),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"), // Expecting an ISO string or similar valid date string
    location: z.string().min(3, "Location must be at least 3 characters").max(255),
    coverImage: z.string().optional(),
    status: z.enum(["draft", "published", "canceled"]),
});

export const updateEventSchema = createEventSchema.partial().extend({
    id: z.number(),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
