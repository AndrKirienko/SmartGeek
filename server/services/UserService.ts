import BaseContext from "@server/di/BaseContext";

export class UserService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAllMentors(): Promise<any> {
    const { UserModel } = this.di;

    return UserModel.findAll({
      attributes: { exclude: ["password"] },
      where: {
        role: "mentor",
      },
      raw: true,
    });
  }

  public getAll(): Promise<any> {
    const { UserModel } = this.di;

    return UserModel.findAll({
      attributes: { exclude: ["password"] },
      raw: true,
    });
  }

  public getMentorWithCourses(id: number): Promise<any> {
    const { UserModel, CourseModel } = this.di;

    return UserModel.findOne({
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
    }).then((mentor: any) => {
      if (!mentor) return null;
      return mentor.toJSON();
    });
  }

  public createMentor({
    first_name,
    last_name,
    email,
  }: {
    first_name: string;
    last_name: string;
    email: string;
  }): Promise<any> {
    const { UserModel } = this.di;

    return UserModel.create({
      first_name,
      last_name,
      email,
      role: "mentor",
      avatar: null,
      password: "temporary123",
    }).then((user: any) => {
      const { password, ...safeUser } = user.get({ plain: true });
      return safeUser;
    });
  }

  public deleteMentor(id: number): Promise<any> {
    const { UserModel } = this.di;

    return UserModel.destroy({
      where: {
        id,
        role: "mentor",
      },
    }).then((deletedCount: number) => {
      if (!deletedCount) {
        return Promise.reject(new Error("Mentor not found"));
      }
      return { success: true };
    });
  }

  public updateMentor(
    id: number,
    body: { first_name: string; last_name: string; email: string }
  ): Promise<any> {
    const { UserModel } = this.di;

    return UserModel.findOne({
      where: { id, role: "mentor" },
    })
      .then((mentor: any) => {
        if (!mentor) {
          return Promise.reject(new Error("Mentor not found"));
        }

        return mentor.update({
          first_name: body.first_name,
          last_name: body.last_name,
          email: body.email,
        });
      })
      .then((updatedMentor: any) => {
        const { password, ...safeMentor } = updatedMentor.get({ plain: true });
        return safeMentor;
      });
  }
}
