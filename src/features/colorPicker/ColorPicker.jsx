import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { btn_red, btn_green, btn_blue, btn_white } from './colorPickerSlice'

const ColorPicker = () => {
    const colorPicker = useSelector((state) => state.colorPicker.color)

    const dispatch = useDispatch()
  return (
    <div>
        <div style={{ width: '200px', height: '200px', backgroundColor: colorPicker, border: '1px solid black', margin: 'auto' }}></div>
            
            <div style={{ marginTop: '10px' }}>
                <button onClick={() => dispatch(btn_red())}>Red</button>
                <button onClick={() => dispatch(btn_green())}>Green</button>
                <button onClick={() => dispatch(btn_blue())}>Blue</button>
                <button onClick={() => dispatch(btn_white())}>White</button>
            </div>
    </div>
  )
}

export default ColorPicker