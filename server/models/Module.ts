import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Module extends Model {
    declare id: number;
    declare title: string;
    declare description: string;
    declare cover_image: string;
    declare module_order: number;
    declare course_id: number;

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      Module.belongsTo(models.Course, {
        foreignKey: "course_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      Module.hasMany(models.Lesson, {
        foreignKey: "module_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  Module.init(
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
      cover_image: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      module_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      course_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
      },
    },
    {
      tableName: "modules",
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [{ fields: ["course_id"] }],
    }
  );

  return Module;
};
