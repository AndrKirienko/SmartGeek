import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../server/models";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const messages = await db.Message.findAll({ raw: true });
    res.status(200).json(messages);
  } catch (e) {
    res.status(500).json({ error: "DB error" });
  }
}
