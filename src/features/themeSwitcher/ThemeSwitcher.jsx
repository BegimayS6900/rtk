import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from './themeSwitcherSlice';

const ThemeSwitcher = () => {
  // Получаем текущую тему из Redux
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  // Определяем стили в зависимости от темы
  const isLight = theme === 'light';
  
  const containerStyle = {
    backgroundColor: isLight ? '#ffffff' : '#1e1e1e',
    color: isLight ? '#000000' : '#ffffff',
    padding: '20px',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={containerStyle}>
      <h2>Текущая тема: {isLight ? 'Светлая ☀️' : 'Тёмная 🌙'}</h2>
      
      <button onClick={() => dispatch(toggleTheme())}>
        Переключить тему
      </button>
    </div>
  );
};

export default ThemeSwitcher;