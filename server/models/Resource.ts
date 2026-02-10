import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class Resource extends Model {
  declare id: number;
  declare lesson_id: number;
  declare link: string;
  declare resource_type: "video" | "doc" | "text";

  declare created_at: Date;
  declare updated_at: Date;
}

export type ResourceType = typeof Resource;

export default ({ database }: IServerContainer) => {
  Resource.init(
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
      link: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      resource_type: {
        type: DataTypes.ENUM("video", "doc", "text"),
        allowNull: false,
      },
    },
    {
      tableName: "resources",
      sequelize: database.sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [{ fields: ["lesson_id"] }],
    }
  );
  return Resource;
};
