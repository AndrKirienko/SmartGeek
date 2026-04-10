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

export default {
  Mentor: asClass(Mentor).singleton(),
  Auth: asClass(Auth).singleton(),
  Category: asClass(Category).singleton(),
  Course: asClass(Course).singleton(),
};
