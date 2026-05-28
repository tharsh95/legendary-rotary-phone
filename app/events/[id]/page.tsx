"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Event } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { use } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Calendar, MapPin, Pencil, Trash2, Tag, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { EventSidebarStats } from "@/components/events/EventSidebarStats";

async function fetchEvent(id: string): Promise<Event> {
    const res = await fetch(`/api/events/${id}`);
    if (!res.ok) {
        if (res.status === 404) throw new Error("Event not found");
        throw new Error("Failed to fetch event");
    }
    return res.json();
}

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const queryClient = useQueryClient();

    const { data: event, isLoading, isError, error } = useQuery({
        queryKey: ["events", id],
        queryFn: () => fetchEvent(id),
    });

    const deleteMutation = useMutation({
        mutationFn: async () => {
            const res = await fetch(`/api/events/${id}`, {
                method: "DELETE",
            });
            if (!res.ok) {
                throw new Error("Failed to delete event");
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["events"] });
            router.push("/");
        },
    });

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
            deleteMutation.mutate();
        }
    };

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
                    <p className="text-red-500 font-medium">Event not found.</p>
                    <Link href="/">
                        <Button>Back to Events</Button>
                    </Link>
                </div>
            </DashboardShell>
        );
    }

    return (
        <DashboardShell>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Content Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Banner Section */}
                    <div className="bg-surface border border-border rounded-xl overflow-hidden relative">
                        {/* Banner Image */}
                        <div className="h-48 w-full bg-gradient-to-r from-blue-900 to-purple-900 relative">
                            {/* Placeholder Banner */}
                            <div className="absolute inset-0 bg-black/20" />
                        </div>

                        <div className="px-6 pb-6 pt-12 relative">
                            {/* Event Logo - Overlapping Banner */}
                            <div className="absolute -top-10 left-6 rounded-full p-1 bg-surface">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-3xl font-bold text-white shadow-lg overflow-hidden relative">
                                    {/* Initials or Logo */}
                                    {event.title.charAt(0)}
                                    {/* <Image src="..." /> */}
                                </div>
                            </div>

                            <div className="flex justify-between items-start pl-24">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h1 className="text-2xl font-bold text-text-primary">{event.title}</h1>
                                        <span className="bg-surface-hover text-text-muted text-xs px-2 py-0.5 rounded-full border border-border capitalize">
                                            {event.status}
                                        </span>
                                    </div>
                                    <p className="text-text-muted text-sm line-clamp-1">{event.description}</p>
                                </div>

                                <div className="flex gap-2">
                                    <Link href={`/events/${event.id}/edit`}>
                                        <Button variant="secondary" className="h-9 w-9 p-0 rounded-lg">
                                            <Pencil className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                    <Button variant="danger" onClick={handleDelete} className="h-9 w-9 p-0 rounded-lg bg-surface hover:bg-red-500/20 border-border hover:border-red-500">
                                        <Trash2 className="w-4 h-4 text-text-muted hover:text-red-500" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Event Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-surface border border-border rounded-xl p-6 space-y-4">
                            <div className="flex items-start gap-4">
                                <Calendar className="w-5 h-5 text-blue-500 mt-1" />
                                <div>
                                    <p className="text-text-primary font-medium">
                                        {format(new Date(event.date), "dd MMMM, yyyy")} - {format(new Date(event.date), "HH:mm a")}
                                    </p>
                                    <p className="text-text-muted text-sm">(GMT-6 Central Time)</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Tag className="w-5 h-5 text-blue-500 mt-1" />
                                <div>
                                    <p className="text-text-primary font-medium">Sports, Baseball</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-blue-500 mt-1" />
                                <div>
                                    <p className="text-text-primary font-medium">{event.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {/* Policy Card */}
                            <div className="bg-surface border border-border rounded-xl p-4 flex items-center justify-between">
                                <div>
                                    <p className="text-text-muted text-xs mb-1">Policy</p>
                                    <p className="text-text-primary font-medium">Gastonia Ghost Peppers Policy</p>
                                </div>
                            </div>
                            {/* Organizer Card */}
                            <div className="bg-surface border border-border rounded-xl p-4 flex items-center justify-between">
                                <div>
                                    <p className="text-text-muted text-xs mb-1">Organizer</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center text-xs text-red-500 font-bold">G</div>
                                        <p className="text-text-primary font-medium">Gastonia Ghost Peppers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tags Section */}
                    <div className="bg-surface border border-border rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-text-primary font-medium">Tags</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {["Fire Works", "High Spender", "Music Lover", "Loyal", "VIP", "Sports"].map(tag => (
                                <span key={tag} className="px-3 py-1 bg-surface-hover rounded-full text-xs text-text-secondary border border-border">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Ticket Collection Tabs Placeholder */}
                    <div className="bg-surface border border-border rounded-xl p-1 overflow-hidden">
                        <div className="flex border-b border-border bg-surface-hover/30">
                            {["Ticket Collections", "Ticket Categories", "Attendee List", "Promotions / Discounts"].map((tab, i) => (
                                <button key={tab} className={`px-4 py-3 text-sm font-medium ${i === 0 ? 'text-text-primary border-b-2 border-primary bg-surface' : 'text-text-muted hover:text-text-primary'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="p-8 text-center text-text-muted">
                            <div className="flex justify-end mb-4">
                                <Button className="gap-2">
                                    + Attach Collection
                                </Button>
                            </div>
                            <div className="py-12 border border-dashed border-border rounded-lg">
                                <p>No Ticket Collection Attached</p>
                                <p className="text-xs mt-1">Attach a ticket collection to enable publishing and sales.</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Sidebar Column */}
                <div className="lg:col-span-1">
                    <EventSidebarStats />
                </div>

            </div>
        </DashboardShell>
    );
}
