import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../server/models";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const users = await db.User.findAll({
      attributes: { exclude: ["password"] },
      raw: true,
    });

    return res.status(200).json(users);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "DB error" });
  }
}
