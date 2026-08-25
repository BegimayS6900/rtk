import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: ""
};

const userNameSlice = createSlice({
  name: "userName",
  initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    clearName: (state) => {
      state.name = "";
    }
  }
});

export const { setName, clearName } = userNameSlice.actions;
export default userNameSlice.reducer;