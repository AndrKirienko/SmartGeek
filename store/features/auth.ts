import { call, fork, put, take } from "redux-saga/effects";
import { xSave } from "@utils/xFetch";
import { RootState } from "@store/index";
import { action } from "@store/actions";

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
    case LOGIN_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case LOGIN_FULFILLED:
      return {
        ...state,
        loading: false,
        user: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case LOGIN_REJECTED:
      return {
        ...state,
        loading: false,
        code: action.payload.code,
        error: action.payload.message,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

function* sagaLogin() {
  while (true) {
    const { payload } = yield take(LOGIN_PENDING);
    try {
      const result = yield call(xSave, "/api/login", payload);
      yield put(actionLoginFulfilled(result));
    } catch (error: any) {
      yield put(actionLoginRejected(error));
    }
  }
}

export const authSagas = [fork(sagaLogin)];

//------LOGIN------
export const LOGIN_PENDING = "LOGIN_PENDING";
export const LOGIN_FULFILLED = "LOGIN_FULFILLED";
export const LOGIN_REJECTED = "LOGIN_REJECTED";

export const actionLoginPending = (payload: any) =>
  action(LOGIN_PENDING, payload);
export const actionLoginFulfilled = (payload: any) =>
  action(LOGIN_FULFILLED, payload);
export const actionLoginRejected = (error: any) =>
  action(LOGIN_REJECTED, error);

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthCode = (state: RootState) => state.auth.code;
export const selectAuthMessage = (state: RootState) => state.auth.message;
