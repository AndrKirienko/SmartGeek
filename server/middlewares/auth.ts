import { Middleware } from "@server/decorators/use";

export const auth: Middleware = async (req, res, next) => {
  console.log("Middleware auth called");
  await next();
};
