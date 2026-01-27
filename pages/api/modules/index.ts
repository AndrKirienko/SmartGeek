import type { NextApiRequest, NextApiResponse } from "next";
import { MessageService } from "../../../server/services/message.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const modules = await MessageService.getAll();
    res.status(200).json(modules);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
