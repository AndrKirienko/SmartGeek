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

export class Models {
  public models: any = {};
  constructor({ database }: any) {
    const sequelize = database.sequelize;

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

    modelDefiners.forEach((definer) => {
      const model = definer(sequelize);
      this.models[model.name] = model;
    });

    Object.keys(this.models).forEach((modelName) => {
      if (this.models[modelName].associate) {
        this.models[modelName].associate(this.models);
      }
    });

    this.models.sequelize = sequelize;
  }
}
