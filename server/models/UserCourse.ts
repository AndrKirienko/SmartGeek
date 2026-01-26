import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class UserCourse extends Model {
    declare id: number;
    declare course_id: number | null;
    declare student_user_id: number;
    declare status: "in_progress" | "completed";
    declare started_at: Date | null;
    declare last_entered: Date | null;

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      UserCourse.belongsTo(models.Course, {
        foreignKey: "course_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

      UserCourse.belongsTo(models.User, {
        foreignKey: "student_user_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      UserCourse.hasMany(models.Message, {
        foreignKey: "user_course_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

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
      sequelize,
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
