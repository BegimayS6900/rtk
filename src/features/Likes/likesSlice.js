import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const likesSlice = createSlice({
  name: "likes",

  initialState,

  reducers: {
    addLike: (state) => {
      state.count += 1;
    },
    removeLike: (state) => {
      if (state.count > 0) {
        state.count -= 1;
      }
    },
    resetLikes: (state) => {
      state.count = 0;
    },
  },
});

export const { addLike, removeLike, resetLikes } = likesSlice.actions;

export default likesSlice.reducer;
