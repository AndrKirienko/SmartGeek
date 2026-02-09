import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class UserService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAllMentors() {
    const users = await this.di.UserModel.findAll({
      attributes: { exclude: ["password"] },
      where: {
        role: "mentor",
      },
      raw: true,
    });
    return serializeDates(users);
  }

  async getAll() {
    const users = await this.di.UserModel.findAll({
      attributes: { exclude: ["password"] },
      raw: true,
    });
    return serializeDates(users);
  }

  async getMentorWithCourses(id: number) {
    const mentor = await this.di.UserModel.findOne({
      where: {
        id,
        role: "mentor",
      },
      attributes: ["id", "first_name", "last_name", "email", "avatar"],
      include: [
        {
          model: this.di.CourseModel,

          attributes: ["id", "title"],
          // where: {
          //   status: "published",
          // },
          required: false,
        },
      ],
    });

    if (!mentor) {
      throw new Error("Mentor not found");
    }

    return serializeDates(mentor);
  }

  async createMentor({
    first_name,
    last_name,
    email,
  }: {
    first_name: string;
    last_name: string;
    email: string;
  }) {
    const user = await this.di.UserModel.create({
      first_name,
      last_name,
      email,
      role: "mentor",
      avatar: null,
      password: "temporary123",
    });

    const { password, ...safeUser } = user.get({ plain: true });

    return serializeDates(safeUser);
  }

  async deleteMentor(id: number) {
    const deleted = await this.di.UserModel.destroy({
      where: {
        id,
        role: "mentor",
      },
    });

    if (!deleted) {
      throw new Error("Mentor not found");
    }

    return { success: true };
  }

  async updateMentor(
    id: number,
    body: { first_name: string; last_name: string; email: string }
  ) {
    const mentor = await this.di.UserModel.findOne({
      where: { id, role: "mentor" },
    });
    if (!mentor) throw new Error("Mentor not found");

    await mentor.update({
      first_name: body.first_name,
      last_name: body.last_name,
      email: body.email,
    });

    const { password, ...safeMentor } = mentor.get({ plain: true });
    return serializeDates(safeMentor);
  }
}
