import { Model, DataTypes } from "sequelize";
import { IServerContainer } from "@server/di/container";
import { IModelContainer } from "@server/models/index";

export class Course extends Model {
  declare id: number;
  declare title: string;
  declare description: string;
  declare creator_user_id: number | null;
  declare owner_user_id: number | null;
  declare category_id: number | null;
  declare cover_image: string | null;
  declare status: "draft" | "published" | "closed";

  declare created_at: number;
  declare updated_at: number;
  
  static associate(di: IModelContainer) {
    this.belongsTo(di.CategoryModel, {
      foreignKey: "category_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    this.belongsTo(di.UserModel, {
      foreignKey: "creator_user_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    this.belongsTo(di.UserModel, {
      foreignKey: "owner_user_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.ModuleModel, {
      foreignKey: "course_id",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
    this.hasMany(di.UserCourseModel, {
      foreignKey: "course_id",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  }
}

export type CourseType = typeof Course;

export default ({ database }: IServerContainer) => {
  Course.init(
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
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      creator_user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      owner_user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      category_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      cover_image: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("draft", "published", "closed"),
        allowNull: false,
        defaultValue: "draft",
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
      tableName: "courses",
      sequelize: database.sequelize,
      timestamps: false,
      hooks: {
        beforeUpdate(instance: Course) {
          instance.updated_at = Date.now();
        },
      },
      indexes: [
        { unique: true, fields: ["title"] },
        { fields: ["creator_user_id"] },
        { fields: ["owner_user_id"] },
        { fields: ["category_id"] },
      ],
    }
  );
  return Course;
};
