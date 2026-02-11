import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class UserLesson extends Model {
  declare id: number;
  declare lesson_id: number;
  declare user_id: number;
  declare status: "in_progress" | "completed";
  declare completed_at: number | null;

  declare created_at: number;
  declare updated_at: number;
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
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.BIGINT,
        allowNull: false,
        defaultValue: () => Date.now(),
      },
      updated_at: {
        type: DataTypes.BIGINT,
        allowNull: false,
        defaultValue: () => Date.now(),
      },
    },
    {
      tableName: "user_lessons",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: UserLesson) {
          instance.updated_at = Date.now();
        },
      },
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
