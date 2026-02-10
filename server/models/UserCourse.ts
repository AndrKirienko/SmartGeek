import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class UserCourse extends Model {
  declare id: number;
  declare course_id: number | null;
  declare student_user_id: number;
  declare status: "in_progress" | "completed";
  declare started_at: Date | null;
  declare last_entered: Date | null;

  declare created_at: Date;
  declare updated_at: Date;
}

export type UserCourseType = typeof UserCourse;

export default ({ database }: IServerContainer) => {
  UserCourse.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      course_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      student_user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("in_progress", "completed"),
        allowNull: false,
        defaultValue: "in_progress",
      },
      started_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      last_entered: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "user_courses",
      sequelize: database.sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["course_id", "student_user_id"],
        },
      ],
    }
  );
  return UserCourse;
};
