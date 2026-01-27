import type { NextApiRequest, NextApiResponse } from "next";
import { UserService } from "../../../server/services/user.service";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const users = await UserService.getAll();
    return res.status(200).json(users);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "DB error" });
  }
}
