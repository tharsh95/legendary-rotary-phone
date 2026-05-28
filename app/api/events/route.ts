import { NextResponse } from "next/server";
import { createEvent, getEvents } from "@/services/event-service";
import { createEventSchema } from "@/validators/event-validator";
import { ZodError } from "zod";

export async function GET() {
    try {
        const data = await getEvents();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Error fetching events:", error);
        return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Parse date string to Date object for Drizzle
        const validationResult = createEventSchema.safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json({ error: validationResult.error.format() }, { status: 400 });
        }

        const { date, ...rest } = validationResult.data;

        const newEvent = await createEvent({
            ...rest,
            date: new Date(date),
        });

        return NextResponse.json(newEvent, { status: 201 });
    } catch (error) {
        console.error("Error creating event:", error);
        return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
    }
}
