import { createSlice, PayloadAction } from "@reduxjs/toolkit";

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

const mentorsSlice = createSlice({
  name: "mentors",
  initialState,
  reducers: {
    readMentorsRequest(state) {
      state.loading = true;
      state.error = null;
    },
    readMentorsSuccess(state, action: PayloadAction<Mentor[]>) {
      state.list = action.payload;
      state.loading = false;
    },
    readMentorsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const mentorsActions = mentorsSlice.actions;
export default mentorsSlice.reducer;
