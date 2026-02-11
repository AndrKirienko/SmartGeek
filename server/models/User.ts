import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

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
        beforeUpdate(instance: User) {
          instance.updated_at = Date.now();
        },
      },
    }
  );

  return User;
};
