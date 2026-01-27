import type { NextApiRequest, NextApiResponse } from "next";
import { LessonService } from "../../../server/services/lesson.service";


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const lessons = await LessonService.getAll();
    res.status(200).json(lessons);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "DB error" });
  }
}
