import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    color: 'white'
}

const colorPickerSlice = createSlice({
    name: 'colorPicker',
    initialState,
    reducers: {
        btn_red: (state) => {
            state.color = 'red'
        },
        btn_green: (state) => {
            state.color = 'green'
        },
        btn_blue: (state) => {
            state.color = 'blue'
        },
        btn_white: (state) => {
            state.color = 'white'
        }
    }
    
})

export const {btn_red, btn_green, btn_blue,btn_white} = colorPickerSlice.actions

export default colorPickerSlice.reducer