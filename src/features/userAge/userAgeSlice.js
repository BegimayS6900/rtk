import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "Азамат",
  age: 18
};

const userAgeSlice = createSlice({
  name: 'userAge',
  initialState,
  reducers: {
    increment: (state) => {
      state.age += 1;
    },
    decrement: (state) => {
      state.age -= 1;
    },
    reset: (state) => {
      state.age = initialState.age; // Сброс к исходным 18 годам
    }
  }
});

export const { increment, decrement, reset } = userAgeSlice.actions;
export default userAgeSlice.reducer;