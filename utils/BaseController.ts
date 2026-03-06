import "reflect-metadata";
import { StatusCodes } from "http-status-codes";
import { NextApiRequest, NextApiResponse } from "next";
import BaseContext from "@server/di/BaseContext";
import { Middleware } from "@server/decorators/use";

interface ApiResponse<T> {
  data: T;
  message: string;
  code: string;
}

export default abstract class BaseController extends BaseContext {
  private responseMessage = "";
  private responseCode = "success";

  protected message(text: string) {
    this.responseMessage = text;
  }

  protected code(code: string) {
    this.responseCode = code;
  }

  protected responseFormatting<T>(data: T): ApiResponse<T> {
    const formatted = {
      data,
      message: this.responseMessage,
      code: this.responseCode,
    };

    this.responseMessage = "";
    this.responseCode = "success";

    return formatted;
  }

  private async executeMiddlewares(
    middlewares: Middleware[],
    req: any,
    res: any
  ): Promise<void> {
    const pipeline = middlewares.reduceRight<() => Promise<void>>(
      (next, middleware): (() => Promise<void>) => {
        return async () => {
          await middleware(req, res, next);
        };
      },
      async () => {}
    );

    await pipeline();
  }

  private async handleRouteRequest(
    req: any,
    res: any,
    httpMethod: string,
    payload: any
  ) {
    req.body = payload.body;
    req.query = payload.query;
    req.params = payload.params;

    const symbol = Object.getOwnPropertySymbols(req).find(
      (s) => s.toString() === "Symbol(NextInternalRequestMeta)"
    );

    const routeName = symbol ? req[symbol]?.invokeOutput ?? null : null;

    const prototype = Object.getPrototypeOf(this);

    const metadata = Reflect.getMetadata(routeName, prototype) || {};
    const methodName = metadata[httpMethod]?.[0];

    if (!methodName || typeof (this as any)[methodName] !== "function")
      return null;

    const classMiddlewares: Middleware[] =
      Reflect.getMetadata("middlewares", prototype, "__class__") ?? [];

    const methodMiddlewares: Middleware[] =
      Reflect.getMetadata("middlewares", prototype, methodName) ?? [];

    const allMiddlewares = [...classMiddlewares, ...methodMiddlewares];

    if (allMiddlewares.length) {
      await this.executeMiddlewares(allMiddlewares, req, res);
    }

    return await (this as any)[methodName]({
      ...payload,
      req,
      res,
      user: req.user,
      session: req.session,
    });
  }

  protected async logIn(req: any, user: any): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      req.logIn(user, (err: any) => {
        if (err) return reject(err);
        resolve();
      });
    });
    if (req.session?.commit) await req.session.commit();
  }

  public API() {
    return async (req: NextApiRequest, res: NextApiResponse) => {
      try {
        const result = await this.handleRouteRequest(req, res, req.method!, {
          body: req.body,
          query: req.query,
        });

        if (!result) {
          return res.status(StatusCodes.NOT_FOUND).end();
        }

        return res.status(StatusCodes.OK).json(this.responseFormatting(result));
      } catch (error: any) {
        return res.status(error.statusCode).json({
          data: {},
          message: error.errors,
          code: error.code ?? "error",
        });
      }
    };
  }
}
