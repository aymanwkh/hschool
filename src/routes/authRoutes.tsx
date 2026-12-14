import { Hono } from 'hono';
import type { Context } from 'hono';
import bcrypt from 'bcrypt';
import { findUserByEmail } from '../db/userQueries.js';
import { BaseLayout } from '../BaseLayout.js'
import { COOKIE_SECRET, redirectIfAuthenticated, requireAuth } from '../authMiddleware.js';
import { deleteCookie, getSignedCookie, setSignedCookie } from 'hono/cookie';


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

    await setSignedCookie(c, 'session_user_id', String(user.id), COOKIE_SECRET, {
      httpOnly: true, // Prevents client-side JS from reading the cookie (XSS protection)
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
      path: '/',
      maxAge: 60 * 60 * 24,
    });

    return c.json({ message: 'Login successful', redirectUrl: '/' });
  } catch (err) {
    return c.json({ error: 'Internal server error' }, 500);
  }
};
const handleLogout = (c: Context) => {
  deleteCookie(c, 'session_user_id', { path: '/' });
  return c.redirect('/login');
};

const authRoutes = new Hono();
authRoutes.get('/login', redirectIfAuthenticated, showLoginPage);
authRoutes.post('/api/login', handleLogin);
authRoutes.post('/logout', handleLogout);
authRoutes.get('/', async (c) => {
  const userIdStr = await getSignedCookie(c, COOKIE_SECRET, 'session_user_id');

  if (userIdStr) {
    return c.redirect('/index');
  }

  return c.redirect('/login');
});
authRoutes.get(
  '/index',
  requireAuth, 
  async (c: Context) => {
    return c.html(<BaseLayout title='index'><script src="/public/js/index.js"></script></BaseLayout>);
})

export default authRoutes;
