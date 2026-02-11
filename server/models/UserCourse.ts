import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

export class UserCourse extends Model {
  declare id: number;
  declare course_id: number | null;
  declare student_user_id: number;
  declare status: "in_progress" | "completed";
  declare started_at: number | null;
  declare last_entered: number | null;

  declare created_at: number;
  declare updated_at: number;

  static associate(di: IModelContainer) {
    this.belongsTo(di.CourseModel, {
      foreignKey: "course_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    this.belongsTo(di.UserModel, {
      foreignKey: "student_user_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.MessageModel, {
      foreignKey: "user_course_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  }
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
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      last_entered: {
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
      tableName: "user_courses",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: UserCourse) {
          instance.updated_at = Date.now();
        },
      },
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
