import { Calendar, CheckCircle2, XCircle, LayoutList } from "lucide-react";

export function EventStats({
    total,
    upcoming,
    ongoing,
    cancelled
}: {
    total: number;
    upcoming: number;
    ongoing: number;
    cancelled: number;
}) {
    const stats = [
        {
            label: "Total events",
            value: total,
            change: "+10% From last week",
            icon: LayoutList,
            color: "bg-yellow-500/10 text-yellow-500",
            changeColor: "text-green-500",
        },
        {
            label: "Upcoming events",
            value: upcoming,
            change: "+12% From last week",
            icon: Calendar,
            color: "bg-blue-500/10 text-blue-500",
            changeColor: "text-green-500",
        },
        {
            label: "Ongoing events",
            value: ongoing,
            change: "-12% From last week",
            icon: CheckCircle2,
            color: "bg-green-500/10 text-green-500",
            changeColor: "text-red-500",
        },
        {
            label: "Cancelled events",
            value: cancelled,
            change: "+5% From last week",
            icon: XCircle,
            color: "bg-red-500/10 text-red-500",
            changeColor: "text-green-500",
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
                <div key={stat.label} className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-between">
                    <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-lg ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-text-muted">{stat.label}</h3>
                        <p className="text-3xl font-bold text-text-primary mt-1">{stat.value}</p>
                        <p className={`text-xs mt-2 ${stat.changeColor} font-medium`}>
                            {stat.change}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
