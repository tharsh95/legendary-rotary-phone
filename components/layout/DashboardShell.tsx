import { ReactNode } from "react";
import { TopNav } from "./TopNav";

export function DashboardShell({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-text-primary font-sans selection:bg-primary/20">
            <TopNav />
            <main className="p-6 max-w-[1600px] mx-auto space-y-8">
                {children}
            </main>
        </div>
    );
}
