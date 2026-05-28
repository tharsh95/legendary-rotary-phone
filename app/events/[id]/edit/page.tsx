"use client";

import EventForm from "@/components/events/EventForm";
import { useQuery } from "@tanstack/react-query";
import { Event } from "@/lib/schema";
import { use } from "react";
import { Button } from "@/components/ui/button";
import { DashboardShell } from "@/components/layout/DashboardShell";
import Link from "next/link";

async function fetchEvent(id: string): Promise<Event> {
    const res = await fetch(`/api/events/${id}`);
    if (!res.ok) {
        throw new Error("Failed to fetch event");
    }
    return res.json();
}

export default function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);

    const { data: event, isLoading, isError } = useQuery({
        queryKey: ["events", id],
        queryFn: () => fetchEvent(id),
    });

    if (isLoading) {
        return (
            <DashboardShell>
                <div className="flex justify-center items-center h-[50vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            </DashboardShell>
        );
    }

    if (isError || !event) {
        return (
            <DashboardShell>
                <div className="flex flex-col justify-center items-center h-[50vh] gap-4">
                    <p className="text-red-500">Failed to load event for editing.</p>
                    <Link href="/">
                        <Button>Back to Events</Button>
                    </Link>
                </div>
            </DashboardShell>
        );
    }

    return (
        <DashboardShell>
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-text-primary mb-8 text-center">Edit Event</h1>
                <EventForm initialData={event} />
            </div>
        </DashboardShell>
    );
}
