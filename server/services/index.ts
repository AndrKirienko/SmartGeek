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

const rawServices = {
  UserService,
  CategoryService,
  CourseService,
  ModuleService,
  LessonService,
  ResourceService,
  UserCourseService,
  UserLessonService,
  MessageService,
};

export const services = Object.entries(rawServices).reduce(
  (acc, [name, service]) => {
    acc[name as keyof IServiceContainer] = asClass(service as any).singleton();
    return acc;
  },
  {} as any
);
