import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Resource extends Model {
    static associate(models: any) {
      Resource.belongsTo(models.Lesson, {
        foreignKey: "lesson_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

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
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Resource;
};
