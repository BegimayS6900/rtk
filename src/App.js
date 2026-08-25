import './App.css';
import ColorPicker from './features/colorPicker/ColorPicker';
import Counter from './features/counter/Counter';
import FontSise from './features/fontSize/FontSise';
import Light from './features/light/Light';
import Likes from './features/Likes/Likes';
import Message from './features/message/Message';
import ThemeSwitcher from './features/themeSwitcher/ThemeSwitcher';
import TodoList from './features/todos/TodoList';
import UserAge from './features/userAge/UserAge';
import UserName from './features/userName/UserName';
import TextVisibility from './features/visibility/TextVisibility';

function App() {
  return (
    <div className="App">
      <Counter/>
      <hr/>
      <TodoList/>
      <hr/>
      <Light/>
      <hr/>
      <TextVisibility/>
      <hr/>
      <Message/>
      <hr/>
      <UserAge/>
      <hr/>
      <UserName/>
      <hr/>
      <Likes/>
      <hr/>
      <ThemeSwitcher/>
      <hr/>
      <ColorPicker/>
      <hr/>
      <FontSise/>
    </div>
  );
}

export default App;
