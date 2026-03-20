import { createSlice, createAction, PayloadAction } from "@reduxjs/toolkit";

export interface Mentor {
  id: number;
  avatar: string;
  first_name: string;
  last_name: string;
  email: string;
}

interface MentorsState {
  list: Mentor[];
  loading: boolean;
  error: string | null;
}

const initialState: MentorsState = {
  list: [],
  loading: false,
  error: null,
};

export const MENTORS_READ_REQUESTED = "MENTORS_READ_REQUEST";
export const MENTORS_READ_SUCCESS = createAction<Mentor[]>(
  "MENTORS_READ_SUCCESS"
);

const mentorsSlice = createSlice({
  name: "mentors",
  initialState,
  reducers: {
    readMentorsRequest(state) {
      state.loading = true;
      state.error = null;
    },
    readMentorsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(MENTORS_READ_SUCCESS, (state, action) => {
      state.list = action.payload;
      state.loading = false;
    });
  },
});

export const mentorsActions = {
  ...mentorsSlice.actions,
  MENTORS_READ_SUCCESS,
};

export default mentorsSlice.reducer;
