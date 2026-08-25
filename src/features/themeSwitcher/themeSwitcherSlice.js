import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "light" // "light" или "dark"
};

const themeSwitcherSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      // Переключаем тему между light и dark
      state.theme = state.theme === "light" ? "dark" : "light";
    }
  }
});

export const { toggleTheme } = themeSwitcherSlice.actions;
export default themeSwitcherSlice.reducer;