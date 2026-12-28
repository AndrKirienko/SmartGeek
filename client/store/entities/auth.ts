import { call } from "redux-saga/effects";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

const initialState = {
  user: null as null | any,
  loading: false,
  error: null as string | null | {},
  code: null as string | null,
  message: null as string,
};

export function authReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    // LOGIN
    // SIGN_UP
    case "LOGIN_AUTH_REQUEST":
    case "SIGN_UP_AUTH_REQUEST":
    case "LOGOUT_AUTH_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case "LOGIN_AUTH_RESULT":
    case "SIGN_UP_AUTH_RESULT":
      return {
        ...state,
        loading: false,
        user: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case "LOGIN_AUTH_ERROR":
    case "SIGN_UP_AUTH_ERROR":
    case "LOGOUT_AUTH_ERROR":
      return {
        ...state,
        loading: false,
        code: action.payload.code,
        error: action.payload.message,
        message: action.payload.message,
      };

    // LOGOUT
    case "LOGOUT_AUTH_RESULT":
      return {
        ...initialState,
        code: action.payload.code,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

export class Auth extends BaseEntity {
  @action()
  public *signUp(payload: any) {
    return yield call(this.xSave, "/api/sign-up", payload);
  }
  @action()
  public *login(payload: any) {
    return yield call(this.xSave, "/api/login", payload);
  }

  @action()
  public *logout(_payload: any) {
    return yield call(this.xSave, "/api/logout", {});
  }
}

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthCode = (state: RootState) => state.auth.code;
export const selectAuthMessage = (state: RootState) => state.auth.message;
