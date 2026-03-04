import { asClass } from "awilix";

import { AuthController } from "@server/controllers/AuthController";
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
  AuthController: AuthController;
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

const rawControllers = {
  AuthController,
  UserController,
  CategoryController,
  CourseController,
  ModuleController,
  LessonController,
  ResourceController,
  UserCourseController,
  UserLessonController,
  MessageController,
};

export const controllers = Object.entries(rawControllers).reduce(
  (acc, [name, controller]) => {
    acc[name as keyof IControllerContainer] = asClass(
      controller as any
    ).singleton();
    return acc;
  },
  {} as any
);
