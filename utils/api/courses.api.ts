import { xRead } from "@utils/xFetch";

export const CoursesAPI = {
  getAll() {
    return xRead("/api/courses");
  },
};
