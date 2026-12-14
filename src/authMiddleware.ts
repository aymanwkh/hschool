import { defineMiddleware } from 'hono/handler';
import { getSignedCookie } from 'hono/cookie';

export const COOKIE_SECRET = 'super-secret-signing-key-change-me';

export type AuthEnv = {
  Variables: {
    userId: number;
  };
};

export const requireAuth = defineMiddleware<AuthEnv>(async (c, next) => {
  const userIdStr = await getSignedCookie(c, COOKIE_SECRET, 'session_user_id');

  if (!userIdStr) {
    return c.redirect('/login');
  }

  c.set('userId', Number(userIdStr));
  await next();
});
export const redirectIfAuthenticated = defineMiddleware(async (c, next) => {
  const userIdStr = await getSignedCookie(c, COOKIE_SECRET, 'session_user_id');

  if (userIdStr) {
    return c.redirect('/');
  }

  await next();
});