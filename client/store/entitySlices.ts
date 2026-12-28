export const ENTITY_SLICES = {
  users: "User",
  courses: "Course",
  categories: "Category",
  modules: "Module",
  lessons: "Lesson",
  messages: "Message",
} as const;

export type EntitySlice = keyof typeof ENTITY_SLICES;

export type Entities = {
  [K in EntitySlice]: Record<string, any>;
};
