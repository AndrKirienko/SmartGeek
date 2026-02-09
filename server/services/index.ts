import { asClass } from "awilix";

import { UserService } from "@services/UserService";
import { CategoryService } from "@services/CategoryService";
import { CourseService } from "@services/CourseService";
import { ModuleService } from "@services/ModuleService";
import { LessonService } from "@services/LessonService";
import { ResourceService } from "@services/ResourceService";
import { UserCourseService } from "@services/UserCourseService";
import { UserLessonService } from "@services/UserLessonService";
import { MessageService } from "@services/MessageService";

export interface IServiceContainer {
  UserService: UserService;
  CategoryService: CategoryService;
  CourseService: CourseService;
  ModuleService: ModuleService;
  LessonService: LessonService;
  ResourceService: ResourceService;
  UserCourseService: UserCourseService;
  UserLessonService: UserLessonService;
  MessageService: MessageService;
}

export const services = {
  UserService: asClass(UserService).singleton(),
  CategoryService: asClass(CategoryService).singleton(),
  CourseService: asClass(CourseService).singleton(),
  ModuleService: asClass(ModuleService).singleton(),
  LessonService: asClass(LessonService).singleton(),
  ResourceService: asClass(ResourceService).singleton(),
  UserCourseService: asClass(UserCourseService).singleton(),
  UserLessonService: asClass(UserLessonService).singleton(),
  MessageService: asClass(MessageService).singleton(),
};
