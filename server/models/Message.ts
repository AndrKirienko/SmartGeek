import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
  class Message extends Model {
    declare id: number;
    declare message: string;
    declare sender_user_id: number | null;
    declare user_course_id: number | null;

    declare created_at: Date;
    declare updated_at: Date;

    static associate(models: any) {
      Message.belongsTo(models.User, {
        foreignKey: "sender_user_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

      Message.belongsTo(models.UserCourse, {
        foreignKey: "user_course_id",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

  Message.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      sender_user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
      user_course_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
      },
    },
    {
      tableName: "messages",
      sequelize,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [{ fields: ["sender_user_id"] }, { fields: ["user_course_id"] }],
    }
  );

  return Message;
};
