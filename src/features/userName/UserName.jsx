import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setName, clearName } from "./userNameSlice";

const UserName = () => {

  const [text, setText] = useState("");

  const savedName = useSelector((state) => state.userName.name);
  const dispatch = useDispatch();

  const handleSave = () => {
    if (text.trim() !== "") {
      dispatch(setName(text));
      setText(""); 
    }
  };

  const handleClear = () => {
    dispatch(clearName());
  };

  return (
    <div>
      <h2>Сохраненное имя: {savedName || "Имя не задано"}</h2>

      <input
        type="text"
        placeholder="Введите имя..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <button onClick={handleSave}>Сохранить имя</button>
      <button onClick={handleClear}>Очистить имя</button>
    </div>
  );
};

export default UserName;