import React from 'react' 
import { useDispatch, useSelector } from 'react-redux'
import { turnOff, turnOn } from './lightSlice'

const Light = () => {

    const isOn = useSelector((state) => state.light.isOn)
    const dispatch = useDispatch()
    
  return (
    <section 
    style={{
        padding: "20px",
        backgroundColor: isOn ? "yellow" : "gray"
    }}>
        <h2>Переключатель света</h2>

        <p>{isOn ? "Свет включен" : "Свет выключен"}</p>

        <button onClick={() => dispatch(turnOn())}>
        Вкдючить
        </button>

        <button onClick={() => dispatch(turnOff())}>
        Выкдючить
        </button>
    </section>

  )
}

export default Light