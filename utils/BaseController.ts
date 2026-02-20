import { StatusCodes } from "http-status-codes";
import {
  NextApiRequest,
  NextApiResponse,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from "next";
import BaseContext from "@server/di/BaseContext";

export default abstract class BaseController extends BaseContext {
  private async handleRouteRequest(req: any, httpMethod: string, payload: any) {
    const symbol = Object.getOwnPropertySymbols(req).find(
      (s) => s.toString() === "Symbol(NextInternalRequestMeta)"
    );

    const routeName = symbol ? req[symbol]?.invokeOutput ?? null : null;

    const metadata =
      Reflect.getMetadata(routeName, Object.getPrototypeOf(this)) || {};
    const methodName = metadata[httpMethod]?.[0];

    if (!methodName || typeof (this as any)[methodName] !== "function")
      return null;

    return (this as any)[methodName](payload);
  }

  public handler() {
    return async (req: NextApiRequest, res: NextApiResponse) => {
      try {
        const result = await this.handleRouteRequest(req, req.method!, {
          body: req.body,
          params: req.query,
        });

        if (!result) {
          return res.status(StatusCodes.NOT_FOUND).end();
        }

        return res.status(StatusCodes.OK).json({
          data: result,
          message: "",
          code: "success",
        });
      } catch (error: any) {
        return res.status(error.statusCode).json({ error });
      }
    };
  }

  public SSRHandler<T = any>() {
    return async (
      context: GetServerSidePropsContext
    ): Promise<
      GetServerSidePropsResult<{ data: T; message: string; code: string }>
    > => {
      try {
        const result = await this.handleRouteRequest(
          context.req,
          context.req.method!,
          {
            params: context.params ?? {},
          }
        );

        if (!result) {
          return { notFound: true };
        }

        return {
          props: {
            data: result,
            message: "",
            code: "success",
          },
        };
      } catch (error) {
        console.error(error);
        return { notFound: true };
      }
    };
  }
}
