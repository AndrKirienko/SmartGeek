import { asClass } from "awilix";
import { User } from "@/client/store/entities/users";
import { Auth } from "@/client/store/entities/auth";
import { Category } from "@/client/store/entities/categories";
import { Course } from "@/client/store/entities/courses";
import { Module } from "./modules";
import { Lesson } from "./lessons";
import { Message } from "./messages";

export interface IEntityContainer {
  User: User;
  Auth: Auth;
  Category: Category;
  Course: Course;
  Module: Module;
  Lesson: Lesson;
  Message: Message;
}

const entityClasses = {
  User,
  Auth,
  Category,
  Course,
  Module,
  Lesson,
  Message,
} as const;

export const entities: {
  [K in keyof IEntityContainer];
} = Object.fromEntries(
  Object.entries(entityClasses).map(([name, cls]) => [
    name,
    asClass(cls as any).singleton(),
  ])
) as any;
