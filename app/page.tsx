"use client";

import { useQuery } from "@tanstack/react-query";
import { Event } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { EventStats } from "@/components/events/EventStats";
import { EventsTable } from "@/components/events/EventsTable";
import { Filter, Search, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";

async function fetchEvents(): Promise<Event[]> {
  const res = await fetch("/api/events");
  if (!res.ok) {
    throw new Error("Failed to fetch events");
  }
  return res.json();
}

export default function EventsPage() {
  const { data: events, isLoading, isError } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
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

  if (isError) {
    return (
      <DashboardShell>
        <div className="flex flex-col justify-center items-center h-[50vh] gap-4">
          <p className="text-red-500 font-medium">Failed to load events.</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </DashboardShell>
    );
  }

  const total = events?.length || 0;
  const upcoming = events?.filter((e) => e.status === "published").length || 0;
  const cancelled = events?.filter((e) => e.status === "canceled").length || 0;
  const ongoing = events?.filter((e) => e.status === "draft").length || 0; // Using draft as ongoing proxy

  return (
    <DashboardShell>
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold text-text-primary">Event Overview</h1>

        {/* Date Range Picker Placeholder */}
        <div className="flex items-center bg-surface border border-border rounded-lg p-1">
          {["1D", "7D", "1M", "3M", "Custom"].map((period, i) => (
            <button
              key={period}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${i === 1 ? 'bg-surface-hover text-text-primary' : 'text-text-muted hover:text-text-primary'}`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <EventStats
        total={total}
        upcoming={upcoming}
        ongoing={ongoing}
        cancelled={cancelled}
      />

      <div className="bg-surface border border-border rounded-xl p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <h2 className="text-lg font-semibold text-text-primary">Events <span className="text-text-muted text-sm font-normal">({total})</span></h2>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                className="h-9 w-full md:w-64 bg-background border border-border rounded-lg pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Search by event, location"
              />
            </div>
            <Button variant="secondary" className="h-9 px-3 gap-2">
              Filter <Filter className="w-3.5 h-3.5" />
            </Button>
            <Button variant="secondary" className="h-9 w-9 p-0">
              <Upload className="w-4 h-4" />
            </Button>
            <Link href="/events/new">
              <Button className="h-9 gap-2">
                + Create Event
              </Button>
            </Link>
          </div>
        </div>

        <EventsTable events={events || []} />

        {/* Pagination Placeholder */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
          <Button variant="secondary" className="h-8 w-8 p-0" disabled>&lt;</Button>
          <div className="flex gap-1">
            <Button variant="primary" className="h-8 w-8 p-0 text-xs">1</Button>
            <Button variant="ghost" className="h-8 w-8 p-0 text-xs text-text-muted">2</Button>
            <Button variant="ghost" className="h-8 w-8 p-0 text-xs text-text-muted">3</Button>
            <span className="flex items-center px-1 text-text-muted">...</span>
            <Button variant="ghost" className="h-8 w-8 p-0 text-xs text-text-muted">5</Button>
          </div>
          <Button variant="secondary" className="h-8 w-8 p-0">&gt;</Button>
        </div>
      </div>

    </DashboardShell>
  );
}
