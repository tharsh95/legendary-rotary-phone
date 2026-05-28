"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { createEventSchema } from "@/validators/event-validator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Event } from "@/lib/schema";

type FormData = z.infer<typeof createEventSchema>;

interface EventFormProps {
    initialData?: Event;
    isCustomEditing?: boolean; // naming conflict with isEditing state if we had one
}

export default function EventForm({ initialData }: EventFormProps) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const isEditing = !!initialData;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(createEventSchema),
        defaultValues: initialData
            ? {
                ...initialData,
                // ensure date is formatted for datetime-local input
                date: new Date(initialData.date).toISOString().slice(0, 16),
            }
            : {
                status: "draft",
            },
    });

    const mutation = useMutation({
        mutationFn: async (data: FormData) => {
            const url = isEditing ? `/api/events/${initialData.id}` : "/api/events";
            const method = isEditing ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                throw new Error("Failed to save event");
            }

            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["events"] });
            router.push("/");
            router.refresh();
        },
    });

    const onSubmit = (data: FormData) => {
        mutation.mutate(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl mx-auto p-8 bg-surface rounded-xl border border-border">
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-text-primary mb-6">{isEditing ? "Edit Event" : "Create Event"}</h2>

                <Input
                    label="Event Title"
                    {...register("title")}
                    error={errors.title?.message}
                    placeholder="e.g. Annual Tech Conference"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Date & Time"
                        type="datetime-local"
                        {...register("date")}
                        error={errors.date?.message as string}
                        className="text-text-primary dark:[color-scheme:dark]"
                    />

                    <Select
                        label="Status"
                        options={[
                            { label: "Draft", value: "draft" },
                            { label: "Published", value: "published" },
                            { label: "Canceled", value: "canceled" },
                        ]}
                        {...register("status")}
                        error={errors.status?.message}
                    />
                </div>

                <Input
                    label="Location"
                    {...register("location")}
                    error={errors.location?.message}
                    placeholder="e.g. San Francisco Convention Center"
                />

                <Textarea
                    label="Description"
                    {...register("description")}
                    error={errors.description?.message}
                    placeholder="Describe the event details..."
                    rows={5}
                />
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-border mt-6">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => router.back()}
                    disabled={mutation.isPending}
                >
                    Cancel
                </Button>
                <Button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending ? "Saving..." : isEditing ? "Update Event" : "Create Event"}
                </Button>
            </div>
            {mutation.isError && (
                <p className="text-red-600 text-sm">An error occurred: {mutation.error.message}</p>
            )}
        </form>
    );
}
