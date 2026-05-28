import { DollarSign, Ticket, Users } from "lucide-react";

export function EventSidebarStats() {
    const stats = [
        {
            label: "Total Tickets Sold",
            value: "2,000",
            icon: Ticket,
            color: "bg-blue-500",
        },
        {
            label: "Total Revenue",
            value: "$87,120",
            icon: DollarSign,
            color: "bg-green-500",
        },
        {
            label: "Unique Attendees",
            value: "1,398",
            icon: Users,
            color: "bg-cyan-500",
        },
    ];

    return (
        <div className="bg-surface border border-border rounded-xl p-4 space-y-4">
            <h3 className="text-text-primary font-medium mb-4">Event Summary</h3>
            {stats.map((stat) => (
                <div key={stat.label} className="bg-surface-hover/50 rounded-lg p-6 flex flex-col items-center text-center">
                    <div className={`p-3 rounded-xl ${stat.color} bg-opacity-20 text-white mb-3`}>
                        <div className={`p-2 rounded-lg ${stat.color}`}>
                            <stat.icon className="w-5 h-5 text-white" />
                        </div>
                    </div>
                    <p className="text-text-muted text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
            ))}

            {/* Pagination dots simulation */}
            <div className="flex justify-center gap-1.5 mt-4">
                <div className="w-1.5 h-1.5 rounded-full bg-text-muted"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-text-muted"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-text-muted"></div>
            </div>
        </div>
    );
}
