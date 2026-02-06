import { Sequelize } from "sequelize";
import sequelize from "@server/db_connection";

import UserModel from "@server/models/User";
import CategoryModel from "@server/models/Category";
import CourseModel from "@server/models/Course";
import ModuleModel from "@server/models/Module";
import LessonModel from "@server/models/Lesson";
import ResourceModel from "@server/models/Resource";
import UserCourseModel from "@server/models/UserCourse";
import UserLessonModel from "@server/models/UserLesson";
import MessageModel from "@server/models/Message";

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
