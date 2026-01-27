import type { NextApiRequest, NextApiResponse } from "next";
import { UserCourseService } from "../../../server/services/userCourse.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userCourses = await UserCourseService.getAll();
    res.status(200).json(userCourses);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
