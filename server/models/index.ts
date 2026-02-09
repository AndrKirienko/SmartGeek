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

export const models = {
  UserModel: asFunction(UserModel).singleton(),
  CategoryModel: asFunction(CategoryModel).singleton(),
  CourseModel: asFunction(CourseModel).singleton(),
  ModuleModel: asFunction(ModuleModel).singleton(),
  LessonModel: asFunction(LessonModel).singleton(),
  ResourceModel: asFunction(ResourceModel).singleton(),
  UserCourseModel: asFunction(UserCourseModel).singleton(),
  UserLessonModel: asFunction(UserLessonModel).singleton(),
  MessageModel: asFunction(MessageModel).singleton(),
};

export const setupAssociations = (di: IModelContainer) => {
  const {
    UserModel,
    CategoryModel,
    CourseModel,
    ModuleModel,
    LessonModel,
    ResourceModel,
    UserCourseModel,
    UserLessonModel,
    MessageModel,
  } = di;

  // --- USER ---
  UserModel.hasMany(CourseModel, {
    foreignKey: "creator_user_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });
  UserModel.hasMany(CourseModel, {
    foreignKey: "owner_user_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  UserModel.hasMany(UserCourseModel, {
    foreignKey: "student_user_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  UserModel.hasMany(UserLessonModel, {
    foreignKey: "user_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  UserModel.hasMany(MessageModel, {
    foreignKey: "sender_user_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  // --- CATEGORY ---
  CategoryModel.hasMany(CourseModel, {
    foreignKey: "category_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  // --- COURSE ---
  CourseModel.belongsTo(CategoryModel, {
    foreignKey: "category_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  CourseModel.belongsTo(UserModel, {
    foreignKey: "creator_user_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  CourseModel.belongsTo(UserModel, {
    foreignKey: "owner_user_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  CourseModel.hasMany(ModuleModel, {
    foreignKey: "course_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  CourseModel.hasMany(UserCourseModel, {
    foreignKey: "course_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  // --- MODULES ---
  ModuleModel.belongsTo(CourseModel, {
    foreignKey: "course_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  ModuleModel.hasMany(LessonModel, {
    foreignKey: "module_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // --- LESSON ---
  LessonModel.belongsTo(ModuleModel, {
    foreignKey: "module_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  LessonModel.hasMany(ResourceModel, {
    foreignKey: "lesson_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  LessonModel.hasMany(UserLessonModel, {
    foreignKey: "lesson_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // --- RESOURCE ---
  ResourceModel.belongsTo(LessonModel, {
    foreignKey: "lesson_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // --- USER_COURSE ---
  UserCourseModel.belongsTo(CourseModel, {
    foreignKey: "course_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  UserCourseModel.belongsTo(UserModel, {
    foreignKey: "student_user_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  UserCourseModel.hasMany(MessageModel, {
    foreignKey: "user_course_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  // --- USER_LESSON ---
  UserLessonModel.belongsTo(LessonModel, {
    foreignKey: "lesson_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  UserLessonModel.belongsTo(UserModel, {
    foreignKey: "user_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // --- MESSAGE ---
  MessageModel.belongsTo(UserModel, {
    foreignKey: "sender_user_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  MessageModel.belongsTo(UserCourseModel, {
    foreignKey: "user_course_id",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });
};
