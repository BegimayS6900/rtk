import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    size: 16
}

const fontSizeSlice = createSlice({
    name: 'size',
    initialState,
    reducers: {
        increment: (state) => {
            state.size += 1
        },
        decrement: (state) => {
            state.size -= 1
        },
        reset: (state) => {
            state.size = 16
        }

    }

})

export const {increment, decrement, reset} = fontSizeSlice.actions

export default fontSizeSlice.reducer




