// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import { sql } from "drizzle-orm";
import { index, sqliteTableCreator } from "drizzle-orm/sqlite-core";

/**
 * This is an example of how to use the multi-project schema feature of Drizzle ORM. Use the same
 * database instance for multiple projects.
 *
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = sqliteTableCreator((name) => `shop-manager_${name}`);

export const users = createTable(
  "user",
  (d) => ({
    id: d.integer({ mode: "number" }).primaryKey({ autoIncrement: true }),

    createdAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    createdBy: d.integer({ mode: "number" }).notNull(),

    updatedAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedBy: d.integer({ mode: "number" }).notNull(),

    archivedAt: d.integer({ mode: "timestamp" }),
    archivedBy: d.integer({ mode: "number" }),

    name: d.text({ length: 256 }),
    email: d.text({ length: 256 }).notNull().unique(),
    password: d.text().notNull(),

  }),
  (t) => [
    index("name_idx").on(t.name),
    index("email_idx").on(t.email)
  ],
);
