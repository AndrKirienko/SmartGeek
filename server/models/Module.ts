import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

export class Module extends Model {
  declare id: number;
  declare title: string;
  declare description: string;
  declare cover_image: string;
  declare module_order: number;
  declare course_id: number;

  declare created_at: number;
  declare updated_at: number;

  static associate(di: IModelContainer) {
    this.belongsTo(di.CourseModel, {
      foreignKey: "course_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    this.hasMany(di.LessonModel, {
      foreignKey: "module_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  }
}

export type ModuleType = typeof Module;

export default ({ database }: IServerContainer) => {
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
      tableName: "modules",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: Module) {
          instance.updated_at = Date.now();
        },
      },
      indexes: [{ fields: ["course_id"] }],
    }
  );
  return Module;
};
