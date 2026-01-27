import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Course extends Model {
    declare id: number;
    declare title: string;
    declare description: string;
    declare creator_user_id: number | null;
    declare owner_user_id: number | null;
    declare category_id: number | null;
    declare cover_image: string | null;
    declare status: "draft" | "published" | "closed";

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      Course.belongsTo(models.Category, {
        foreignKey: "category_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

      Course.belongsTo(models.User, {
        foreignKey: "creator_user_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

      Course.belongsTo(models.User, {
        foreignKey: "owner_user_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

      Course.hasMany(models.Module, {
        foreignKey: "course_id",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      Course.hasMany(models.UserCourse, {
        foreignKey: "course_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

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
    },
    {
      tableName: "courses",
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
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
