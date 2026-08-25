import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addLike, removeLike, resetLikes } from './likesSlice';

const Likes = () => {
  // Достаем count из ветки likes
  const count = useSelector((state) => state.likes.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Likes</h2>
      <h3>{count}</h3>

      {/* Кнопка отключается, если лайков 0 */}
      <button 
        onClick={() => dispatch(removeLike())} 
        disabled={count === 0}
      >
        Уменьшить
      </button>
      
      <button onClick={() => dispatch(addLike())}>Увеличить</button>
      <button onClick={() => dispatch(resetLikes())}>Сбросить</button>
    </div>
  );
};

export default Likes;