import type { Context } from 'hono';
import bcrypt from 'bcrypt';
import { findUserByEmail } from '../db/userQueries.js';
import { LoginPage } from '../views/auth/LoginPage.js';

export const showLoginPage = (c: Context) => {
  return c.html(<LoginPage />);
};

interface LoginBody {
  email?: string;
  password?: string;
}

export const handleLogin = async (c: Context) => {
  try {
    const { email, password } = await c.req.json<LoginBody>();
    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400);
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return c.json({ error: 'Invalid email or password' }, 401);
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return c.json({ error: 'Invalid email or password' }, 401);
    }

    return c.json({ message: `Welcome back, ${user.email}!` });
  } catch (err) {
    return c.json({ error: 'Internal server error' }, 500);
  }
};
