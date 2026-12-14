import type { Generated, Insertable, Selectable, Updateable } from 'kysely';

export interface Database {
  users: UsersTable
  pages: PagesTable
}

export interface UsersTable {
  id: Generated<number>;
  email: string;
  password: string;
}
export interface PagesTable {
  id: Generated<number>;
  name: string;
  path: string;
}

export type User = Selectable<UsersTable>;
export type NewUser = Insertable<UsersTable>;
export type UserUpdate = Updateable<UsersTable>;

export type Page = Selectable<PagesTable>;
export type NewPage = Insertable<PagesTable>;
export type PageUpdate = Updateable<PagesTable>;
