import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Category extends Model {
    declare id: number;
    declare title: string;
    declare cover_image: string | null;

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      Category.hasMany(models.Course, {
        foreignKey: "category_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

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
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["title"],
        },
      ],
    }
  );

  return Category;
};
