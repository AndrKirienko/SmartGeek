import { call } from "redux-saga/effects";
import { xSave } from "@utils/xFetch";
import { RootState } from "@store/index";
import BaseEntity from "@utils/BaseEntity";
import { action } from "@server/decorators/action";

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
    case "LOGIN_AUTH_PENDING":
    case "SIGNUP_AUTH_PENDING":
    case "LOGOUT_AUTH_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case "LOGIN_AUTH_FULFILLED":
    case "SIGNUP_AUTH_FULFILLED":
      return {
        ...state,
        loading: false,
        user: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case "LOGIN_AUTH_REJECTED":
    case "SIGNUP_AUTH_REJECTED":
    case "LOGOUT_AUTH_REJECTED":
      return {
        ...state,
        loading: false,
        code: action.payload.code,
        error: action.payload.message,
        message: action.payload.message,
      };

    // LOGOUT
    case "LOGOUT_AUTH_FULFILLED":
      return {
        ...initialState,
        code: action.payload.code,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

class Auth extends BaseEntity {
  @action()
  *login(payload: any) {
    yield call(xSave, "/api/login", payload);
  }

  @action()
  *signUp(payload: any) {
    yield call(xSave, "/api/sign-up", payload);
  }

  @action()
  *logout(_payload: any) {
    yield call(xSave, "/api/logout", {});
  }
}

export const auth = new Auth() as any;

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthCode = (state: RootState) => state.auth.code;
export const selectAuthMessage = (state: RootState) => state.auth.message;
