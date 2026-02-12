import { xRead, xSave, xDelete } from "@utils/xFetch";

export const MentorsAPI = {
  readAll() {
    return xRead("/api/users/mentors");
  },

  save(data: any) {
    return xSave(`/api/users/mentors${data.id ? `/${data.id}` : ""}`, data);
  },

  delete(id: number) {
    return xDelete(`/api/users/mentors/${id}`);
  },
};
