import EventForm from "@/components/events/EventForm";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default function NewEventPage() {
    return (
        <DashboardShell>
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-text-primary mb-8 text-center">Create New Event</h1>
                <EventForm />
            </div>
        </DashboardShell>
    );
}
