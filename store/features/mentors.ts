import { call } from "redux-saga/effects";
import { RootState } from "@store/index";
import { sagaClass, action } from "@server/decorators/action";
import BaseEntity from "@utils/BaseEntity";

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
    case "SAVE_MENTOR_PENDING":
    case "READ_MENTORS_PENDING":
    case "DELETE_MENTOR_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };

    case "SAVE_MENTOR_REJECTED":
    case "READ_MENTORS_REJECTED":
    case "DELETE_MENTOR_REJECTED":
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };

    //SAVE
    case "SAVE_MENTOR_FULFILLED":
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
    case "READ_MENTORS_FULFILLED":
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    //DELETE
    case "DELETE_MENTOR_FULFILLED":
      return {
        ...state,
        loading: false,
        list: state.list.filter((mentor) => mentor.id !== action.payload.id),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

@sagaClass
export class MentorsSaga extends BaseEntity {
  @action()
  static *readMentors(_payload: void) {
    return yield call(this.xRead, "/api/users/mentors");
  }

  @action()
  static *saveMentor(payload: any) {
    return yield call(this.xSave, `/api/users/${payload.id}`, payload);
  }

  @action()
  static *deleteMentor(id: number | string) {
    const result = yield call(this.xDelete, `/api/users/${id}`);
    return { ...result, id };
  }

  static sagas: ReturnType<typeof import("redux-saga/effects").fork>[];
}

export const Mentors = MentorsSaga as any;

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
export const selectMentorsCode = (state: RootState) => state.mentors.code;
export const selectMentorsMessage = (state: RootState) => state.mentors.message;
