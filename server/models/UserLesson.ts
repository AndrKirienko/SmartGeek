import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class UserLesson extends Model {
  declare id: number;
  declare lesson_id: number;
  declare user_id: number;
  declare status: "in_progress" | "completed";
  declare completed_at: Date | null;

  declare created_at: Date;
  declare updated_at: Date;
}

export type UserLessonType = typeof UserLesson;

export default ({ database }: IServerContainer) => {
  UserLesson.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      lesson_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("in_progress", "completed"),
        allowNull: false,
        defaultValue: "in_progress",
      },
      completed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "user_lessons",
      sequelize: database.sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["lesson_id", "user_id"],
        },
      ],
    }
  );
  return UserLesson;
};
