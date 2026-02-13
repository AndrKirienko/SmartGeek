import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export default abstract class BaseController extends BaseContext {
  constructor(opts: any) {
    super(opts);

    return new Proxy(this, {
      get: (target, prop: string) => {
        const original = Reflect.get(target, prop);

        if (typeof original !== "function" || prop === "constructor") {
          return original;
        }

        return (req: NextApiRequest, res: NextApiResponse) =>
          Promise.resolve(original.call(target, req, res))
            .then((data) => res.status(200).json(data))
            .catch((error: any) =>
              res
                .status(500)
                .json({ error: error?.message ?? "Internal Server Error" })
            );
      },
    });
  }
}
