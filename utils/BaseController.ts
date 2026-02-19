import BaseContext from "@server/di/BaseContext";
import {
  NextApiRequest,
  NextApiResponse,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from "next";
import { match, MatchFunction } from "path-to-regexp";
import { ROUTES_KEY, RouteMetadata } from "@server/decorators";

type CompiledRoute = {
  method: string;
  matcher: MatchFunction<object>;
  handlerName: string;
};

export default abstract class BaseController extends BaseContext {
  private compiledRoutes: CompiledRoute[] | null = null;

  private compileRoutes() {
    if (this.compiledRoutes) return this.compiledRoutes;

    const prototype = this.constructor.prototype;

    const routes: RouteMetadata[] =
      Reflect.getMetadata(ROUTES_KEY, prototype) || [];

    this.compiledRoutes = routes.map((route) => ({
      method: route.method,
      matcher: match(route.path, { decode: decodeURIComponent }),
      handlerName: route.handlerName,
    }));

    return this.compiledRoutes;
  }

  private async resolveHandler(url: string, httpMethod: string, payload: any) {
    const cleanUrl = url.split("?")[0];

    const routes = this.compileRoutes();

    for (const route of routes) {
      if (route.method !== httpMethod) continue;

      const result = route.matcher(cleanUrl);

      if (!result) continue;

      payload.params = result.params;

      return (this as any)[route.handlerName](payload);
    }

    return null;
  }

  public handler() {
    return async (req: NextApiRequest, res: NextApiResponse) => {
      try {
        const result = await this.resolveHandler(req.url, req.method, {
          body: req.body,
          query: req.query,
          params: {},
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
        const result = await this.resolveHandler(
          context.resolvedUrl,
          context.req.method,
          {
            params: context.params ?? {},
          }
        );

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
