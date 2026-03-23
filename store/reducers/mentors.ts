import { take, call, put, fork } from "redux-saga/effects";
import { MentorsAPI } from "@utils/api/mentors.api";
import { RootState } from "@store/index";
import {
  MENTORS_READ_REQUESTED,
  MENTORS_READ_SUCCESS,
  MENTORS_READ_FAILURE,
  actionReadMentorsSuccess,
} from "@store/actions";

const initialState = {
  list: [],
  loading: false,
  error: null as string,
};

export function mentorsReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    case MENTORS_READ_REQUESTED:
      return { ...state, loading: true, error: null };

    case MENTORS_READ_SUCCESS:
      return { ...state, loading: false, list: action.payload };

    case MENTORS_READ_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

function* sagaReadMentors() {
  while (true) {
    yield take(MENTORS_READ_REQUESTED);
    const { data } = yield call([MentorsAPI, MentorsAPI.readAll]);
    yield put(actionReadMentorsSuccess(data));
  }
}

export const mentorsSagas = [fork(sagaReadMentors)];

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
