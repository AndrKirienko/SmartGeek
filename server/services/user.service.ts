import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const UserService = {
  async getAll() {
    const users = await db.User.findAll({
      attributes: { exclude: ["password"] },
      raw: true,
    });
    return serializeDates(users);
  },
  async getAllMentors() {
    const users = await db.User.findAll({
      attributes: { exclude: ["password"] },
      where: {
        role: "mentor",
      },
      raw: true,
    });
    return serializeDates(users);
  },
};
