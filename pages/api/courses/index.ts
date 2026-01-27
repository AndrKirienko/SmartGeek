import type { NextApiRequest, NextApiResponse } from "next";
import { CourseService } from "../../../server/services/course.servise";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const courses = await CourseService.getAll();
    res.status(200).json(courses);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
