import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

export class Lesson extends Model {
  declare id: number;
  declare title: string;
  declare description: string;
  declare cover_image: string | null;
  declare lesson_order: number;
  declare module_id: number;

  declare created_at: number;
  declare updated_at: number;

  static associate(di: IModelContainer) {
    this.belongsTo(di.ModuleModel, {
      foreignKey: "module_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.ResourceModel, {
      foreignKey: "lesson_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.UserLessonModel, {
      foreignKey: "lesson_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  }
}

export type LessonType = typeof Lesson;

export default ({ database }: IServerContainer) => {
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
      cover_image: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      lesson_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      module_id: {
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
      tableName: "lessons",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: Lesson) {
          instance.updated_at = Date.now();
        },
      },
      indexes: [{ fields: ["module_id"] }],
    }
  );
  return Lesson;
};
