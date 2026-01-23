import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Course extends Model {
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
    }
  );

  return Course;
};
