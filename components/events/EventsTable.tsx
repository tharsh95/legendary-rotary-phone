import { Event } from "@/lib/schema";
import { format } from "date-fns";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

export function EventsTable({ events }: { events: Event[] }) {
    return (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-border text-text-muted text-xs uppercase">
                            <th className="px-6 py-4 font-medium">Event Name</th>
                            <th className="px-6 py-4 font-medium">Date & Time</th>
                            <th className="px-6 py-4 font-medium">Location</th>
                            <th className="px-6 py-4 font-medium">Tickets Sold</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {events.map((event) => (
                            <tr key={event.id} className="hover:bg-surface-hover/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-surface-hover flex items-center justify-center text-lg">
                                            {/* Placeholder Icon based on first letter */}
                                            {event.title.charAt(0)}
                                        </div>
                                        <span className="font-medium text-text-primary truncate max-w-[200px]">{event.title}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-text-secondary">
                                    {format(new Date(event.date), "MMM d, h:mm a")}
                                </td>
                                <td className="px-6 py-4 text-sm text-text-secondary">
                                    {event.location}
                                </td>
                                <td className="px-6 py-4 text-sm text-text-secondary">
                                    {/* Mock Data */}
                                    {Math.floor(Math.random() * 5000)}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize border
                    ${event.status === 'published' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                            event.status === 'canceled' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 
                         ${event.status === 'published' ? 'bg-green-500' :
                                                event.status === 'canceled' ? 'bg-red-500' :
                                                    'bg-yellow-500'}`}
                                        />
                                        {event.status === 'published' ? 'Upcoming' : event.status}
                                        {/* Mapping published to Upcoming for visual match if needed */}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Link href={`/events/${event.id}`}>
                                        <button className="p-2 hover:bg-surface-hover rounded-full text-text-muted transition-colors">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {events.length === 0 && (
                <div className="p-12 text-center text-text-muted">No events found.</div>
            )}
        </div>
    );
}
