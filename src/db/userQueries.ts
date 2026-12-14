import { db } from './client.js';
import type { NewUser, User } from './types.js';

export async function findUserByEmail(email: string): Promise<User | undefined> {
  return await db
    .selectFrom('users')
    .selectAll()
    .where('email', '=', email)
    .executeTakeFirst();
}
export async function findUserById(id: number): Promise<User | undefined> {
  return await db
    .selectFrom('users')
    .selectAll()
    .where('id', '=', id)
    .executeTakeFirst();
}
export async function createUser(newUser: NewUser): Promise<User> {
  return await db
    .insertInto('users')
    .values(newUser)
    .returningAll()
    .executeTakeFirstOrThrow();
}
