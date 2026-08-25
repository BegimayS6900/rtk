import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTextVisibility } from './textVisibilitySlice'

const TextVisibility = () => {

    const isVisible = useSelector((state) => state.textVisibility.isVisible)
    const dispatch = useDispatch()
  return (
    <section>
        {isVisible ? <h2>Hello world</h2> : ''}
        <button onClick={() => dispatch(toggleTextVisibility())}>on/off</button>
    </section>
  )
}

export default TextVisibility