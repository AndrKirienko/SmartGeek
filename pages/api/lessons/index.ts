import type { NextApiRequest, NextApiResponse } from "next";
import { getAllLessons } from "../../../server/services/lesson.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const lessons = await getAllLessons();
    res.status(200).json(lessons);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "DB error" });
  }
}
