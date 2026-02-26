import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { UniqueConstraintError } from "sequelize";
import BaseContext from "@server/di/BaseContext";
import { ServiceException } from "@server/exceptions/ServiceException";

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
    }).then((data) => data?.get({ plain: true }));
  }

  public async save(data: any): Promise<any> {
    const { UserModel } = this.di;
    const id = data?.id ? Number(data.id) : null;
    try {
      let user;

      if (id) {
        user = await UserModel.findOne({ where: { id } });

        if (!user) {
          throw new ServiceException(
            ReasonPhrases.NOT_FOUND,
            StatusCodes.NOT_FOUND,
            "user_save_failed"
          );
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
    } catch (error: any) {
      if (error instanceof UniqueConstraintError) {
        throw new ServiceException(
          "Email already exists",
          StatusCodes.CONFLICT,
          "Email already exists"
        );
      }

      throw error;
    }
  }

  public async delete(id: number): Promise<any> {
    const { UserModel } = this.di;

    const data = await UserModel.destroy({
      where: { id },
    });

    if (!data) {
      throw new ServiceException(
        ReasonPhrases.NOT_FOUND,
        StatusCodes.NOT_FOUND,
        "user_delete_failed"
      );
    }

    return { success: true };
  }
}
