import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

export class Resource extends Model {
  declare id: number;
  declare lesson_id: number;
  declare link: string;
  declare resource_type: "video" | "doc" | "text";

  declare created_at: number;
  declare updated_at: number;

  static associate(di: IModelContainer) {
    this.belongsTo(di.LessonModel, {
      foreignKey: "lesson_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  }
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
      tableName: "resources",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: Resource) {
          instance.updated_at = Date.now();
        },
      },
      indexes: [{ fields: ["lesson_id"] }],
    }
  );
  return Resource;
};
