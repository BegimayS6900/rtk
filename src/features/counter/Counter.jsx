import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './counterSlice'

const Counter = () => {
    const count = useSelector((state) => state.counter.value)

    const dispatch = useDispatch()
  return (
    <div>
        <h2>Counter</h2>

        <h3>{count}</h3>

        <button onClick={() => dispatch(decrement())}>Уменьшить</button>
        <button onClick={() => dispatch(increment())}>Увеличить</button>
        <button onClick={() => dispatch(reset())}>Сбросить</button>

    </div>
  )
}

export default Counter