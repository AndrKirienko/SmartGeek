import BaseContext from "@server/di/BaseContext";

export class UserService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAllMentors(): Promise<any> {
    const { UserModel } = this.di;

    return await UserModel.findAll({
      attributes: { exclude: ["password"] },
      where: {
        role: "mentor",
      },
      raw: true,
    });
  }

  public async getAll(): Promise<any> {
    const { UserModel } = this.di;

    return await UserModel.findAll({
      attributes: { exclude: ["password"] },
      raw: true,
    });
  }

  public async getMentorWithCourses(id: number): Promise<any> {
    const { UserModel, CourseModel } = this.di;

    const data = await UserModel.findOne({
      where: {
        id,
        role: "mentor",
      },
      attributes: ["id", "first_name", "last_name", "email", "avatar"],
      include: [
        {
          model: CourseModel,
          attributes: ["id", "title"],
          required: false,
        },
      ],
    });

    if (!data) return null;

    return data.toJSON();
  }

  public async save(
    id: number | null,
    data: { first_name: string; last_name: string; email: string }
  ): Promise<any> {
    const { UserModel } = this.di;

    let user;

    if (id) {
      user = await UserModel.findOne({ where: { id, role: "mentor" } });

      if (!user) {
        throw new Error("Mentor not found");
      }

      await user.update(data);
    } else {
      user = await UserModel.create({
        ...data,
        role: "mentor",
        avatar: null,
        password: "temporary123",
      });
    }

    const plainUser = user.get({ plain: true });
    const { password, ...safeUser } = plainUser;

    return safeUser;
  }

  public async deleteMentor(id: number): Promise<any> {
    const { UserModel } = this.di;

    const data = await UserModel.destroy({
      where: {
        id,
        role: "mentor",
      },
    });

    if (!data) {
      throw new Error("Mentor not found");
    }

    return { success: true };
  }
}
