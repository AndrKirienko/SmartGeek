import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../server/models";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const categories = await db.Category.findAll({ raw: true });
    res.status(200).json(categories);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
