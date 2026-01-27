import type { NextApiRequest, NextApiResponse } from "next";
import { CategoryService } from "../../../server/services/category.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const categories = await CategoryService.getAll();
    res.status(200).json(categories);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
