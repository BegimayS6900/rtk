import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    isVisibility: true
}

const textVisibilitySlice = createSlice({
    name: "textVisibility",
    initialState,
    reducers: {
  toggleTextVisibility: (state) => {
    state.isVisible = !state.isVisible;
  }
}
})
export const { toggleTextVisibility } = textVisibilitySlice.actions

export default textVisibilitySlice.reducer