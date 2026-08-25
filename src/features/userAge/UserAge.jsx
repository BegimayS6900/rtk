import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "./userAgeSlice";

const UserAge = () => {
  // Достаем свойство age, а не value
  const userAge = useSelector((state) => state.userAge.age);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Возраст: {userAge}</h2>

      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(reset())}>Сбросить</button>
    </div>
  );
};

export default UserAge;