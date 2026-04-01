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
    // SIGN_UP
    case LOGIN_PENDING:
    case SIGN_UP_PENDING:
    case LOGOUT_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case LOGIN_FULFILLED:
    case SIGN_UP_FULFILLED:
      return {
        ...state,
        loading: false,
        user: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case LOGIN_REJECTED:
    case SIGN_UP_REJECTED:
    case LOGOUT_REJECTED:
      return {
        ...state,
        loading: false,
        code: action.payload.code,
        error: action.payload.message,
        message: action.payload.message,
      };

    // LOGOUT
    case LOGOUT_FULFILLED:
      return {
        ...initialState,
        code: action.payload.code,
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

function* sagaSignUp() {
  while (true) {
    const { payload } = yield take(SIGN_UP_PENDING);
    try {
      const result = yield call(xSave, "/api/sign-up", payload);
      yield put(actionSignUpFulfilled(result));
    } catch (error: any) {
      yield put(actionSignUpRejected(error));
    }
  }
}

function* sagaLogout() {
  while (true) {
    yield take(LOGOUT_PENDING);
    try {
      const result = yield call(xSave, "/api/logout", {});
      yield put(actionLogoutFulfilled(result));
    } catch (error: any) {
      yield put(actionLogoutRejected(error));
    }
  }
}

export const authSagas = [fork(sagaLogin), fork(sagaSignUp), fork(sagaLogout)];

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

//------SIGN_UP------
export const SIGN_UP_PENDING = "SIGN_UP_PENDING";
export const SIGN_UP_FULFILLED = "SIGN_UP_FULFILLED";
export const SIGN_UP_REJECTED = "SIGN_UP_REJECTED";

export const actionSignUpPending = (payload: any) =>
  action(SIGN_UP_PENDING, payload);
export const actionSignUpFulfilled = (payload: any) =>
  action(SIGN_UP_FULFILLED, payload);
export const actionSignUpRejected = (payload: any) =>
  action(SIGN_UP_REJECTED, payload);

//------LOGOUT------
export const LOGOUT_PENDING = "LOGOUT_PENDING";
export const LOGOUT_FULFILLED = "LOGOUT_FULFILLED";
export const LOGOUT_REJECTED = "LOGOUT_REJECTED";

export const actionLogoutPending = (payload: any) =>
  action(LOGOUT_PENDING, payload);
export const actionLogoutFulfilled = (payload: any) =>
  action(LOGOUT_FULFILLED, payload);
export const actionLogoutRejected = (error: any) =>
  action(LOGOUT_REJECTED, error);

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthCode = (state: RootState) => state.auth.code;
export const selectAuthMessage = (state: RootState) => state.auth.message;
