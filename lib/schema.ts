import { mysqlTable, serial, varchar, text, timestamp, mysqlEnum } from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const events = mysqlTable("events", {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description").notNull(),
    date: timestamp("date").notNull(),
    location: varchar("location", { length: 255 }).notNull(),
    coverImage: varchar("cover_image", { length: 255 }),
    status: mysqlEnum("status", ["draft", "published", "canceled"]).default("draft").notNull(),
    createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).onUpdateNow().notNull(),
});

export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
