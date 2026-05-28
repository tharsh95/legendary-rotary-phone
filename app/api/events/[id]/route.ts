import { NextResponse } from "next/server";
import { getEventById, updateEvent, deleteEvent } from "@/services/event-service";
import { updateEventSchema } from "@/validators/event-validator";

// Helper to access params correctly in Next.js 15+ (if needed, but standard params works generally)
// However, in Next.js 13/14 App Router, params is an object.
// We need to type the params argument.

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const eventId = parseInt(id, 10);
        if (isNaN(eventId)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        const event = await getEventById(eventId);
        if (!event) {
            return NextResponse.json({ error: "Event not found" }, { status: 404 });
        }

        return NextResponse.json(event);
    } catch (error) {
        console.error("Error fetching event:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const eventId = parseInt(id, 10);
        if (isNaN(eventId)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        const body = await request.json();

        // Partial validation for updates + id check
        // Ideally we might want a separate schema or reuse createEventSchema.partial()
        const validationResult = updateEventSchema.omit({ id: true }).partial().safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json({ error: validationResult.error.format() }, { status: 400 });
        }

        const { date, ...rest } = validationResult.data;

        const updateData: any = { ...rest };
        if (date) {
            updateData.date = new Date(date);
        }

        const updated = await updateEvent(eventId, updateData);

        if (!updated) {
            return NextResponse.json({ error: "Event not found or failed to update" }, { status: 404 });
        }

        return NextResponse.json(updated);
    } catch (error) {
        console.error("Error updating event:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const eventId = parseInt(id, 10);
        if (isNaN(eventId)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        await deleteEvent(eventId);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error deleting event:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
