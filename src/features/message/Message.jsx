import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearMessage, changeMessage, resetMessage } from './messageSlice';

const Message = () => {
  const dispatch = useDispatch();
  const text = useSelector((state) => state.message.text);
  
  const [inputText, setInputText] = useState('');

  const handleUpdate = () => {
    if (inputText.trim()) {
      dispatch(changeMessage(inputText));
      setInputText('');
    }
  };

  return (
    <section>
      <h2>Текущее сообщение:</h2>
      <p>{text}</p>

        <input 
          type="text" 
          value={inputText} 
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Введите новое сообщение"
        />
        <button onClick={handleUpdate}>Изменить</button>
      

     
        <button onClick={() => dispatch(clearMessage())}>Очистить</button>
        <button onClick={() => dispatch(resetMessage())}>Сбросить</button>
      
    </section>
  );
};

export default Message;