import bcrypt from "bcrypt";
import { StatusCodes } from "http-status-codes";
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

  public async findUserWithEmailAndPassword(
    email: string,
    password: string
  ): Promise<any> {
    const { UserModel } = this.di;

    const user = await UserModel.findOne({
      where: { email },
      attributes: ["id", "email", "password"],
    });

    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return null;

    const { password: _, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword;
  }

  public async getUserById(id: number): Promise<any> {
    const { UserModel } = this.di;
    return UserModel.findByPk(id, {
      attributes: { exclude: ["password"] },
    });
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
            "User save failed",
            StatusCodes.NOT_FOUND,
            "user_save_failed"
          );
        }

        await user.update(data);
      } else {
        user = await UserModel.create({
          ...data,
          role: "student",
          avatar: null,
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
          "email_already_exists"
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
        "User delete failed",
        StatusCodes.NOT_FOUND,
        "user_delete_failed"
      );
    }

    return { success: true };
  }
}
