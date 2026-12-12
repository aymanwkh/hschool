import { Hono } from 'hono';
import { showLoginPage, handleLogin } from '../controllers/authController.js';

const authRoutes = new Hono();

authRoutes.get('/login', showLoginPage);
authRoutes.post('/api/login', handleLogin);

export default authRoutes;
