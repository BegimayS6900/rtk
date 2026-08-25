import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset } from './fontSizeSlice'

const FontSise = () => {
  const size = useSelector(
    (state) => state.fontSize.size
  )

  const dispatch = useDispatch()
  return (
    <div>
      <h2 style={{fontSize: `${size}px`}}>Hello world</h2>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(reset())}>Сбросить</button>
    </div>
  )
}

export default FontSise