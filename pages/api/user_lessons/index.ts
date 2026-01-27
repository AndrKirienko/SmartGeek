import type { NextApiRequest, NextApiResponse } from "next";
import { UserLessonService } from "../../../server/services/userLesson.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userLessons = await UserLessonService.getAll();
    res.status(200).json(userLessons);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
