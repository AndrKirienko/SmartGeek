import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../server/models";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const modules = await db.Module.findAll({
      include: {
        model: db.Course,
        attributes: ["id", "title"],
      },
    });
    res.status(200).json(modules);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
