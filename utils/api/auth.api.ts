import { xFetch, xSave } from "@utils/xFetch";

export const AuthAPI = {
  register(data: any) {
    return xSave("/api/sign-up", data);
  },
};
