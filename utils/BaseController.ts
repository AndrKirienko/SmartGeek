import BaseContext from "@server/di/BaseContext";
import {
  NextApiRequest,
  NextApiResponse,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from "next";

export default abstract class BaseController extends BaseContext {
  public handler(routeName: string) {
    return async (req: NextApiRequest, res: NextApiResponse) => {
      const metadata =
        Reflect.getMetadata(routeName, Object.getPrototypeOf(this)) || {};
      const methodName = metadata[req.method as keyof typeof metadata]?.[0];

      if (!methodName || typeof (this as any)[methodName] !== "function") {
        return res.status(404).end();
      }

      return Promise.resolve(
        (this as any)[methodName]({
          body: req.body,
          query: req.query,
          params: req.query,
        })
      )
        .then((data) => res.status(200).json(data))
        .catch((error: any) =>
          res
            .status(500)
            .json({ error: error?.message ?? "Internal Server Error" })
        );
    };
  }

  public SSRHandler<T = any>(
    routeName: string
  ): (
    context: GetServerSidePropsContext
  ) => Promise<GetServerSidePropsResult<{ data: T }>> {
    return async ({ params = {} }) => {
      const metadata =
        Reflect.getMetadata(routeName, Object.getPrototypeOf(this)) || {};

      const methodName = metadata["GET"]?.[0];

      if (!methodName || typeof (this as any)[methodName] !== "function") {
        return { notFound: true };
      }

      try {
        const result = await (this as any)[methodName]({
          params,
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
