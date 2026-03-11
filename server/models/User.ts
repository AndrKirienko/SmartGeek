import { Model, DataTypes } from "sequelize";
import bcrypt from "bcrypt";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

class User extends Model {
  declare id: number;
  declare email: string;
  declare password: string;
  declare first_name: string;
  declare last_name: string;
  declare avatar: string | null;
  declare role: "student" | "mentor" | "admin";

  declare created_at: number;
  declare updated_at: number;

  static associate(di: IModelContainer) {
    this.hasMany(di.CourseModel, {
      foreignKey: "creator_user_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.CourseModel, {
      foreignKey: "owner_user_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.UserCourseModel, {
      foreignKey: "user_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.UserLessonModel, {
      foreignKey: "user_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    this.hasMany(di.MessageModel, {
      foreignKey: "sender_user_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  }
}

export type UserType = typeof User;

export default ({ database }: IServerContainer) => {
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
      tableName: "users",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeCreate: async (instance: User) => {
          if (instance.password) {
            const salt = await bcrypt.genSalt(10);
            instance.password = await bcrypt.hash(instance.password, salt);
          }
        },
        beforeUpdate: async (instance: User) => {
          instance.updated_at = Date.now();
          if (instance.changed("password")) {
            const salt = await bcrypt.genSalt(10);
            instance.password = await bcrypt.hash(instance.password, salt);
          }
        },
      },
    }
  );

  return User;
};
