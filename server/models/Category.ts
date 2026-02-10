import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";

export class Category extends Model {
  declare id: number;
  declare title: string;
  declare cover_image: string | null;

  declare created_at: Date;
  declare updated_at: Date;
}

export type CategoryType = typeof Category;

export default ({ database }: IServerContainer) => {
  Category.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      cover_image: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    {
      tableName: "categories",
      sequelize: database.sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );
  return Category;
};
