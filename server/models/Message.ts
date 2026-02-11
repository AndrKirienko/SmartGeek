import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class Message extends Model {
  declare id: number;
  declare message: string;
  declare sender_user_id: number | null;
  declare user_course_id: number | null;

  declare created_at: number;
  declare updated_at: number;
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
      tableName: "messages",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: Message) {
          instance.updated_at = Date.now();
        },
      },
      indexes: [{ fields: ["sender_user_id"] }, { fields: ["user_course_id"] }],
    }
  );
  return Message;
};
