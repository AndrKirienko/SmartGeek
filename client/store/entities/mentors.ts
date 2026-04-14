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

export function mentorsReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    case "SAVE_MENTOR_REQUEST":
    case "READ_MENTOR_REQUEST":
    case "DELETE_MENTOR_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };

    case "SAVE_MENTOR_ERROR":
    case "READ_MENTOR_ERROR":
    case "DELETE_MENTOR_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };

    //SAVE
    case "SAVE_MENTOR_RESULT":
      return {
        ...state,
        loading: false,
        list: state.list.map((mentor) =>
          mentor.id === action.payload.data.id ? action.payload.data : mentor
        ),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    // READ
    case "READ_MENTOR_RESULT":
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    //DELETE
    case "DELETE_MENTOR_RESULT":
      return {
        ...state,
        loading: false,
        list: state.list.filter(
          (mentor) => mentor.id !== action.payload.data.id
        ),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

export class Mentor extends BaseEntity {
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

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
export const selectMentorsCode = (state: RootState) => state.mentors.code;
export const selectMentorsMessage = (state: RootState) => state.mentors.message;
