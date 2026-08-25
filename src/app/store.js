import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import todosReducer from "../features/todos/todosSlice"
import lightReducer from "../features/light/lightSlice"
import textVisibilityReducer from "../features/visibility/textVisibilitySlice"
import messageReducer from '../features/message/messageSlice'
import userAgeReducer from '../features/userAge/userAgeSlice'
import userNameReducer from '../features/userName/userNameSlice'
import likesReducer from '../features/Likes/likesSlice'
import themeReducer from '../features/themeSwitcher/themeSwitcherSlice'
import colorPickerReducer from '../features/colorPicker/colorPickerSlice'
import fontSizeReducer from '../features/fontSize/fontSizeSlice'

export const store = configureStore( {
    reducer: {
        counter: counterReducer,
        todos: todosReducer,
        light: lightReducer,
        textVisibility:     textVisibilityReducer,
        message: messageReducer,
        userAge: userAgeReducer,
        userName: userNameReducer,
        likes: likesReducer,
        theme: themeReducer,
        colorPicker: colorPickerReducer,
        fontSize: fontSizeReducer,
    }
})