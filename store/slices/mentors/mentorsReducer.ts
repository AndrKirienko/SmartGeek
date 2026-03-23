import { MENTORS_READ_FAILURE, MENTORS_READ_REQUESTED, MENTORS_READ_SUCCESS } from "@store/actions";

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
      return { ...state, loading: false, list: action.payload};

    case MENTORS_READ_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
