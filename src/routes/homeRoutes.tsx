import { Context, Hono } from "hono";
import { db } from "../db/client";
import { requireAuth } from "../authMiddleware";

const homeRoutes = new Hono();

const getPages = async (c: Context) => {
    const data = await db
        .selectFrom('pages')
        .selectAll()
        .execute();
    return c.json({data})
}
homeRoutes.get('/getPages', requireAuth, getPages);

export default homeRoutes

