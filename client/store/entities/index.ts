import { asClass } from "awilix";
import { Mentor } from "@/client/store/entities/mentors";
import { Auth } from "@/client/store/entities/auth";
import { Category } from "@/client/store/entities/categories";
import { Course } from "@/client/store/entities/courses";

export interface IEntityContainer {
  Mentor: Mentor;
  Auth: Auth;
  Category: Category;
  Course: Course;
}

const entityClasses = {
  Mentor,
  Auth,
  Category,
  Course,
} as const;

export const entities: {
  [K in keyof IEntityContainer];
} = Object.fromEntries(
  Object.entries(entityClasses).map(([name, cls]) => [
    name,
    asClass(cls as any).singleton(),
  ])
) as any;
