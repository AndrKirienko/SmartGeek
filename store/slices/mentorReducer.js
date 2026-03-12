import { MentorsAPI } from "@/utils/api/mentors.api";

const initialState = {
  mentors: [],
  loading: false,
  error: null,
};

export function mentorReducer (state = initialState, action) {
  switch (action.type) {
    case "mentor/FETCH_REQUEST":
      return { ...state, loading: true, error: null };

    case "mentor/FETCH_SUCCESS":
      return { ...state, loading: false, mentors: action.payload };

    case "mentor/FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "mentor/CLEAR":
      return initialState;

    default:
      return state;
  }
}

export const fetchMentorRequest = () => ({ type: "mentor/FETCH_REQUEST" });
export const fetchMentorSuccess = (data) => ({
  type: "mentor/FETCH_SUCCESS",
  payload: data,
});
export const fetchMentorError = (message) => ({
  type: "mentor/FETCH_ERROR",
  payload: message,
});
export const clearMentor = () => ({ type: "mentor/CLEAR" });

export const fetchMentor = () => async (dispatch) => {
  dispatch(fetchMentorRequest());
  try {
    const res = await MentorsAPI.readAll();
    dispatch(fetchMentorSuccess(res.data));
  } catch (err) {
    dispatch(fetchMentorError(err.message));
  }
};
