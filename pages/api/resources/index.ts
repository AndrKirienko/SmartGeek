import type { NextApiRequest, NextApiResponse } from "next";
import { ResourceService } from "../../../server/services/resource.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const resources = await ResourceService.getAll();
    res.status(200).json(resources);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
