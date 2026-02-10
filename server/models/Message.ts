import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class Message extends Model {
  declare id: number;
  declare message: string;
  declare sender_user_id: number | null;
  declare user_course_id: number | null;

  declare created_at: Date;
  declare updated_at: Date;
}

export type MessageType = typeof Message;

export default ({ database }: IServerContainer) => {
  Message.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      sender_user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      user_course_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
    },
    {
      tableName: "messages",
      sequelize: database.sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [{ fields: ["sender_user_id"] }, { fields: ["user_course_id"] }],
    }
  );
  return Message;
};
