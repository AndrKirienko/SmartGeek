import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Lesson extends Model {
    static associate(models: any) {
      Lesson.belongsTo(models.Module, {
        foreignKey: "module_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      Lesson.hasMany(models.Resource, {
        foreignKey: "lesson_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      Lesson.hasMany(models.UserLesson, {
        foreignKey: "lesson_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  Lesson.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      lesson_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      module_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
    },
    {
      tableName: "lessons",
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Lesson;
};
