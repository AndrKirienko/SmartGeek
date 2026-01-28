import { NextApiRequest, NextApiResponse } from "next";
import { createRouter } from "next-connect";

export function createDefaultRouter() {
  return createRouter<NextApiRequest, NextApiResponse>();
}

export const routerOptions = {
  onError: (err: any, req: NextApiRequest, res: NextApiResponse) => {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  },
  onNoMatch: (req: NextApiRequest, res: NextApiResponse) => {
    res.status(404).json({ error: "Not found" });
  },
};
