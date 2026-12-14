import SQLite from 'better-sqlite3';
import { Kysely, SqliteDialect } from 'kysely';
import bcrypt from 'bcrypt';
import type { Database } from './types.js';

const dialect = new SqliteDialect({
  database: new SQLite('./app.db'),
});

export const db = new Kysely<Database>({
  dialect,
});

export async function initDb() {
  await db.schema
    .createTable('users')
    .ifNotExists()
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('email', 'text', (col) => col.notNull().unique())
    .addColumn('password', 'text', (col) => col.notNull())
    .execute();

  // Seed a default test user safely with onConflict
  const hashedPassword = await bcrypt.hash('password123', 10);
  await db
    .insertInto('users')
    .values({
      email: 'admin@example.com',
      password: hashedPassword,
    })
    .onConflict((oc) => oc.column('email').doNothing())
    .execute();
  await db
    .insertInto('users')
    .values({
      email: '1',
      password: await bcrypt.hash('123', 10),
    })
    .onConflict((oc) => oc.column('email').doNothing())
    .execute();
  await db.schema
    .createTable('pages')
    .ifNotExists()
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('name', 'text', (col) => col.notNull().unique())
    .addColumn('path', 'text', (col) => col.notNull())
    .execute();
  await db
    .insertInto('pages')
    .values({
      name: 'pages',
      path: '/home/pages',
    })
    .onConflict((oc) => oc.column('name').doNothing())
    .execute();
}
