import { xSave } from "@utils/xFetch";

export const AuthAPI = {
  register(data: any) {
    return xSave("/api/sign-up", data);
  },

  login(data: any) {
    return xSave("/api/login", data);
  },
};
