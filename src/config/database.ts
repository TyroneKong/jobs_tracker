import { drizzle } from "drizzle-orm/node-postgres";
import express, { type Express } from "express";
import { Pool } from "pg";

const env = process.env;

export const pool = new Pool({
  host: env.DB_HOST,
  port: Number(env.DB_PORT),
  database: env.DB_NAME,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  max: 10,
});

export async function checkDatabaseConnection() {
  const result = await pool.query("SELECT 1");
  console.log("database connected successfully");
  return result;
}

export async function startServer(app: express.Express) {
  try {
    await checkDatabaseConnection();
    app.listen(Number(process.env.PORT ?? 3000));
  } catch (err) {
    console.error(`Application startup failed: ${err}`);
    process.exit(1);
  }
}
