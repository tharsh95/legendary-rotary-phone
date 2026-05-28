"use client";

import { Bell, Search, Settings } from "lucide-react";
import Image from "next/image";

export function TopNav() {
    return (
        <div className="h-16 border-b border-border bg-surface/50 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
                <span className="font-medium text-text-muted">Event Management</span>
                <span className="text-text-muted">/</span>
                <span className="text-text-primary font-medium">Events</span>
            </div>

            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for anything"
                        className="h-9 w-64 bg-surface-hover/50 border border-border rounded-lg pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                    />
                </div>

                {/* Actions */}
                <button className="relative p-2 rounded-full hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border border-surface"></span>
                </button>

                {/* Profile */}
                <div className="flex items-center gap-3 pl-2 border-l border-border">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 overflow-hidden relative">
                        <Image
                            src="https://api.dicebear.com/9.x/avataaars/svg?seed=Hailey"
                            alt="Profile"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="hidden md:block">
                        <p className="text-sm font-medium text-text-primary leading-none">Hailey Carter</p>
                        <p className="text-xs text-text-muted mt-1">Master Admin</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
