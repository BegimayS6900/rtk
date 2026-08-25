import React from 'react' 
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, taggleTodo } from './todosSlice'

const TodoList = () => {
    const [text, setText] = useState('')

    const todos = useSelector((state) => state.todos.items)

    const dispatch = useDispatch()

    const handleAddTodo = () => {
        if (text.trim() === "") {
            return
        }
        dispatch(addTodo(text))

        setText("")
    }
  return (
    <div>
        <h2>Todo List</h2>

        <input
        type="text"
        value={text}
        placeholder='Введите задачу'
        onChange={(event) => setText(event.target.value)}
        />

        <button onClick={handleAddTodo}>Добавить</button>

        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    <input 
                    type="chekbox"
                    checked = {todo.completed}
                    onChange={() => dispatch(taggleTodo(todo.id))}
                    />
                    <span style={{
                        textDecoration: todo.completed ? "line-through" : "none"
                    }}>
                        {todo.text}
                    </span>
                    <button onClick={() => dispatch(deleteTodo(todo.id))}>
                        Удалить
                    </button>
                </li>
            ))}
        </ul>

    </div>
  )
}

export default TodoList