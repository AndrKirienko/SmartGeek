import { asFunction } from "awilix";

import UserModel, { UserType } from "@server/models/User";
import CategoryModel, { CategoryType } from "@server/models/Category";
import CourseModel, { CourseType } from "@server/models/Course";
import ModuleModel, { ModuleType } from "@server/models/Module";
import LessonModel, { LessonType } from "@server/models/Lesson";
import ResourceModel, { ResourceType } from "@server/models/Resource";
import UserCourseModel, { UserCourseType } from "@server/models/UserCourse";
import UserLessonModel, { UserLessonType } from "@server/models/UserLesson";
import MessageModel, { MessageType } from "@server/models/Message";

export interface IModelContainer {
  UserModel: UserType;
  CategoryModel: CategoryType;
  CourseModel: CourseType;
  ModuleModel: ModuleType;
  LessonModel: LessonType;
  ResourceModel: ResourceType;
  UserCourseModel: UserCourseType;
  UserLessonModel: UserLessonType;
  MessageModel: MessageType;
}

const rawModels = {
  UserModel,
  CategoryModel,
  CourseModel,
  ModuleModel,
  LessonModel,
  ResourceModel,
  UserCourseModel,
  UserLessonModel,
  MessageModel,
};

export const models = Object.entries(rawModels).reduce((acc, [name, model]) => {
  const key = name as keyof IModelContainer;
  acc[key] = asFunction(model as any).singleton() as any;
  return acc;
}, {} as IModelContainer);

export const setupAssociations = (di: IModelContainer) => {
  Object.values(di).forEach((model: any) => {
    if (typeof model.associate === "function") {
      model.associate(di);
    }
  });
};
