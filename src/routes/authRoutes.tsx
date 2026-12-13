import { Hono } from 'hono';
import type { Context } from 'hono';
import bcrypt from 'bcrypt';
import { findUserByEmail } from '../db/userQueries.js';
import { BaseLayout } from '../BaseLayout.js'


interface LoginBody {
  email?: string;
  password?: string;
}

const showLoginPage = (c: Context) => {
  return c.html(<BaseLayout title='test'><script src="/public/js/login.js"></script></BaseLayout>);
};

const handleLogin = async (c: Context) => {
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

const authRoutes = new Hono();
authRoutes.get('/login', showLoginPage);
authRoutes.post('/api/login', handleLogin);

export default authRoutes;
