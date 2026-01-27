import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../server/models";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userLessons = await db.UserLesson.findAll({ raw: true });
    res.status(200).json(userLessons);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
