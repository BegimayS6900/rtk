import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
}

const todosSlice = createSlice({
    name: "todos",

    initialState,

    reducers: {
        addTodo: (state, action) => {
            const newTodo = {
                id: Date.now(),
                    text: action.payload,
                    completed: false,
            }
            state.items.push(newTodo)
        },

        taggleTodo: (state, action) => {
            const todo = state.items.find((todo) => todo.id === action.payload)

            if (todo) {
                todo.completed = !todo.completed
            }
        },

        deleteTodo: (state, action) => {
            state.items = state.items.filter((todo) => todo.id !== action.payload)
        }
    }
})

export const { addTodo, taggleTodo, deleteTodo } = todosSlice.actions;

export default todosSlice.reducer;