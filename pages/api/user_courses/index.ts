import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../server/models";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const userCourses = await db.UserCourse.findAll({ raw: true });
    res.status(200).json(userCourses);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
