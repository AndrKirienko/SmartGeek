import { createClient } from "redis";
import { RedisStore } from "connect-redis";
import nextSession from "next-session";
import { promisifyStore } from "next-session/lib/compat";
import passport from "@server/middlewares/passport";

const REDIS_URL = `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`;

const redisClient = createClient({
  url: REDIS_URL,
});

redisClient.connect().catch((e) => {
  console.error("Redis Connection Error", e);
});

const getSession = nextSession({
  store: promisifyStore(
    new RedisStore({
      client: redisClient as any,
    })
  ),
  autoCommit: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 2 * 7 * 24 * 60 * 60, // 2 weeks
    path: "/",
    sameSite: "strict",
  },
  touchAfter: 1 * 7 * 24 * 60 * 60, // 1 week
});

export default async function sessionMiddleware(
  req: any,
  res: any,
  next: () => void
) {
  await getSession(req, res);

  if (req.session && !req.session.regenerate) {
    req.session.regenerate = (cb: any) => cb();
  }
  if (req.session && !req.session.save) {
    req.session.save = (cb: any) => cb();
  }

  await new Promise<void>((resolve) => {
    passport.initialize()(req, res, () => {
      passport.session()(req, res, () => {
        resolve();
      });
    });
  });

  await next();
}
