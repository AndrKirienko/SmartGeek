import type { NextApiRequest, NextApiResponse } from "next";
import { ModuleService } from "../../../server/services/module.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const modules = await ModuleService.getAll();
    res.status(200).json(modules);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
