import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class UserLesson extends Model {
    declare id: number;
    declare lesson_id: number;
    declare user_id: number;
    declare status: "in_progress" | "completed";
    declare completed_at: Date | null;

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      UserLesson.belongsTo(models.Lesson, {
        foreignKey: "lesson_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      UserLesson.belongsTo(models.User, {
        foreignKey: "user_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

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
      sequelize,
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
