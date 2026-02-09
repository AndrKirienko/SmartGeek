import { asClass } from "awilix";
import { UserController } from "@server/controllers/UserController";
import { CategoryController } from "@server/controllers/CategoryController";
import { CourseController } from "@server/controllers/CourseController";
import { ModuleController } from "@server/controllers/ModuleController";
import { LessonController } from "@server/controllers/LessonController";
import { ResourceController } from "@server/controllers/ResourceController";
import { UserCourseController } from "@server/controllers/UserCourseController";
import { UserLessonController } from "@server/controllers/UserLessonController";
import { MessageController } from "@server/controllers/MessageController";

export interface IControllerContainer {
  UserController: UserController;
  CategoryController: CategoryController;
  CourseController: CourseController;
  ModuleController: ModuleController;
  LessonController: LessonController;
  ResourceController: ResourceController;
  UserCourseController: UserCourseController;
  UserLessonController: UserLessonController;
  MessageController: MessageController;
}

export const controllers = {
  UserController: asClass(UserController).singleton(),
  CategoryController: asClass(CategoryController).singleton(),
  CourseController: asClass(CourseController).singleton(),
  ModuleController: asClass(ModuleController).singleton(),
  LessonController: asClass(LessonController).singleton(),
  ResourceController: asClass(ResourceController).singleton(),
  UserCourseController: asClass(UserCourseController).singleton(),
  UserLessonController: asClass(UserLessonController).singleton(),
  MessageController: asClass(MessageController).singleton(),
};
