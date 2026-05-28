import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const connectionString = process.env.DATABASE_URL || "mysql://user:password@localhost:3306/db";

const connection = mysql.createPool(connectionString);

export const db = drizzle(connection);
