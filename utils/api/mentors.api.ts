import { xRead, xSave, xDelete } from "@utils/xFetch";

export const MentorsAPI = {
  getAll() {
    return xRead("/api/users/mentors");
  },

  save(data: any) {
    return data.id
      ? xSave(`/api/users/mentors/${data.id}`, data)
      : xSave("/api/users/mentors", data);
  },

  delete(id: number) {
    return xDelete(`/api/users/mentors/${id}`);
  },
};
