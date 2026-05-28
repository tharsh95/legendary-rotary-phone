import { ButtonHTMLAttributes, forwardRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "ghost";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
                    {
                        "bg-blue-600 text-white hover:bg-blue-500 border border-blue-500":
                            variant === "primary",
                        "bg-surface text-text-primary border border-border hover:bg-surface-hover hover:border-text-muted":
                            variant === "secondary",
                        "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20":
                            variant === "danger",
                        "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-hover": variant === "ghost",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button };
