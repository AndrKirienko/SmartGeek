import { Sequelize } from "sequelize";
import sequelize from "../../db_connection";

import UserModel from "./User";
import CategoryModel from "./Category";
import CourseModel from "./Course";
import ModuleModel from "./Module";
import LessonModel from "./Lesson";
import ResourceModel from "./Resource";
import UserCourseModel from "./UserCourse";
import UserLessonModel from "./UserLesson";
import MessageModel from "./Message";

const modelDefiners = [
  UserModel,
  CategoryModel,
  CourseModel,
  ModuleModel,
  LessonModel,
  ResourceModel,
  UserCourseModel,
  UserLessonModel,
  MessageModel,
];

const db: any = {};

modelDefiners.forEach((definer) => {
  const model = definer(sequelize);
  db[model.name] = model;
});

Object.values(db).forEach((model: any) => {
  if (typeof model.associate === "function") {
    model.associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
