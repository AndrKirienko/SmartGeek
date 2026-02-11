import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

export class Category extends Model {
  declare id: number;
  declare title: string;
  declare cover_image: string | null;

  declare created_at: number;
  declare updated_at: number;

  static associate(di: IModelContainer) {
    this.hasMany(di.CourseModel, {
      foreignKey: "category_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  }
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
      tableName: "categories",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: Category) {
          instance.updated_at = Date.now();
        },
      },
    }
  );
  return Category;
};
