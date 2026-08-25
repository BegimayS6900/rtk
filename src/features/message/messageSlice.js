import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    text: 'Привет, Redux Toolkit'
}

const messageSlice = createSlice({
    name: 'message',
    initialState,
    reducers: {
    changeMessage: (state, action) => {
      state.text = action.payload;
    },
    clearMessage: (state) => {
      state.text = '';
    },
    resetMessage: (state) => {
      state.text = initialState.text;
    }
    }
})

export const { changeMessage, clearMessage, resetMessage} = messageSlice.actions

export default messageSlice.reducer