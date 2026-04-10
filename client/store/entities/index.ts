import { asClass } from "awilix";
import { Mentor } from "@/client/store/entities/mentors";
import { Auth } from "@/client/store/entities/auth";
import { Category } from "@/client/store/entities/categories";
import { Course } from "@/client/store/entities/courses";

const entityClasses = {
  Mentor,
  Auth,
  Category,
  Course,
} as const;

type EntityClasses = typeof entityClasses;

export type IEntityContainer = {
  [key in keyof EntityClasses]: InstanceType<EntityClasses[key]>;
};

export default Object.fromEntries(
  Object.entries(entityClasses).map(([name, cls]) => [
    name,
    asClass(cls as any).singleton(),
  ])
);
