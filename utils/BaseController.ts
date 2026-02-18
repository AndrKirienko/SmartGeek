import BaseContext from "@server/di/BaseContext";
import {
  NextApiRequest,
  NextApiResponse,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from "next";

export default abstract class BaseController extends BaseContext {
  private async resolveHandler(
    routeName: string,
    httpMethod: string,
    payload: any
  ) {
    const metadata =
      Reflect.getMetadata(routeName, Object.getPrototypeOf(this)) || {};

    const methodName = metadata[httpMethod]?.[0];

    if (!methodName || typeof (this as any)[methodName] !== "function") {
      return null;
    }

    return (this as any)[methodName](payload);
  }

  public handler() {
    return async (req: NextApiRequest, res: NextApiResponse) => {
      try {
        const result = await this.resolveHandler(req.url, req.method, {
          body: req.body,
          query: req.query,
          params: req.query,
        });

        if (!result) {
          return res.status(404).end();
        }

        return res.status(200).json(result);
      } catch (error: any) {
        return res
          .status(500)
          .json({ error: error?.message ?? "Internal Server Error" });
      }
    };
  }

  public SSRHandler<T = any>() {
    return async (
      context: GetServerSidePropsContext
    ): Promise<GetServerSidePropsResult<{ data: T }>> => {
      try {
        const result = await this.resolveHandler(context.resolvedUrl, "GET", {
          params: context.params ?? {},
        });

        if (!result) {
          return { notFound: true };
        }

        return {
          props: {
            data: result as T,
          },
        };
      } catch (error) {
        console.error(error);
        return { notFound: true };
      }
    };
  }
}
