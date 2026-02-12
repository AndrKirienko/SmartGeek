import { xRead } from "@utils/xFetch";

export const CoursesAPI = {
  readAll() {
    return xRead("/api/courses");
  },
};
