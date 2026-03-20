import { createSlice, createAction, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  loading: false,
  error: null as string,
};

export const MENTORS_READ_REQUESTED = "MENTORS_READ_REQUEST";
export const MENTORS_READ_SUCCESS = createAction<[]>("MENTORS_READ_SUCCESS");

const mentorsSlice = createSlice({
  name: "mentors",
  initialState,
  reducers: {
    readMentorsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(MENTORS_READ_REQUESTED, (state) => {
      state.loading = true;
      state.error = null;
    });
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
