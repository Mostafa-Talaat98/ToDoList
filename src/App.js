import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [todos , settodos] = useState([]);
  const inputRef = useRef();
  const handler = ()=>{
    const text = inputRef.current.value;
      settodos([ ...todos , text]);
      inputRef.current.value = "";
  }
  return (
    <div className="App">
      <h1>Todo List  App</h1>
      <ul>
        {todos.map((item)=>{
          return <li>{item}</li>
        })}
      </ul>
      <input ref={inputRef}></input>
      <button onClick={handler}>Add</button>
    </div>
  );
}

export default App;
