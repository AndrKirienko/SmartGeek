import { call } from "redux-saga/effects";
import { RootState } from "@/client/store/index";
import { action } from "@/client/decorators/action";
import BaseEntity from "@/client/di/BaseEntity";

const initialState = {
  list: [] as any[],
  loading: false,
  error: null as string | null,
  code: null as string | null,
  message: null as string | null,
};

export function usersReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    case "SAVE_USER_REQUEST":
    case "READ_USER_REQUEST":
    case "DELETE_USER_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };

    case "SAVE_USER_ERROR":
    case "READ_USER_ERROR":
    case "DELETE_USER_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };

    //SAVE
    case "SAVE_USER_RESULT":
      return {
        ...state,
        loading: false,
        list: state.list.map((user) =>
          user.id === action.payload.data.id ? action.payload.data : user
        ),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    // READ
    case "READ_USER_RESULT":
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    //DELETE
    case "DELETE_USER_RESULT":
      return {
        ...state,
        loading: false,
        list: state.list.filter(
          (user) => user.id !== action.payload.data.id
        ),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

export class User extends BaseEntity {
  @action()
  public *read(_payload: void) {
    return yield call(this.xRead, "/api/users/mentors");
  }

  @action()
  public *save(payload: any) {
    return yield call(this.xSave, `/api/users/${payload.id}`, payload);
  }

  @action()
  public *delete(id: number | string) {
    return yield call(this.xDelete, `/api/users/${id}`);
  }
}

export const selectUsersList = (state: RootState) => state.users.list;
export const selectUsersLoading = (state: RootState) => state.users.loading;
export const selectUsersError = (state: RootState) => state.users.error;
export const selectUsersCode = (state: RootState) => state.users.code;
export const selectUsersMessage = (state: RootState) => state.users.message;
