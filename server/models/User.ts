import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class User extends Model {
    declare id: number;
    declare email: string;
    declare password: string;
    declare first_name: string;
    declare last_name: string;
    declare avatar: string | null;
    declare role: "student" | "mentor" | "admin";

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      User.hasMany(models.Course, {
        foreignKey: "creator_user_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
      User.hasMany(models.Course, {
        foreignKey: "owner_user_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

      User.hasMany(models.UserCourse, {
        foreignKey: "student_user_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      User.hasMany(models.UserLesson, {
        foreignKey: "user_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      User.hasMany(models.Message, {
        foreignKey: "sender_user_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      first_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      avatar: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      role: {
        type: DataTypes.ENUM("student", "mentor", "admin"),
        allowNull: false,
      },
    },
    {
      tableName: "users",
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["email"],
        },
      ],
    }
  );

  return User;
};
