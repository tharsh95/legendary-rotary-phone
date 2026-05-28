import { db } from "@/lib/db";
import { events, Event, NewEvent } from "@/lib/schema";
import { count, desc, eq } from "drizzle-orm";

export const getEvents = async (): Promise<Event[]> => {
    console.log("Fetching events...");
    return await db.select().from(events).orderBy(desc(events.date));
};

export const getEventById = async (id: number): Promise<Event | undefined> => {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
};

export const createEvent = async (data: NewEvent): Promise<Event> => {
    const [result] = await db.insert(events).values(data).$returningId();
    // Fetch the created event to return it fully
    const [createdEvent] = await db.select().from(events).where(eq(events.id, result.id));
    return createdEvent!;
};

export const updateEvent = async (id: number, data: Partial<NewEvent>): Promise<Event | undefined> => {
    await db.update(events).set(data).where(eq(events.id, id));
    // Return the updated event
    const [updatedEvent] = await db.select().from(events).where(eq(events.id, id));
    return updatedEvent;
};

export const deleteEvent = async (id: number): Promise<void> => {
    await db.delete(events).where(eq(events.id, id));
};
