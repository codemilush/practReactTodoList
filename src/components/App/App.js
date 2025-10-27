import { useState } from "react";
import "./App.css";
import Form from "../Form/Form";
function App() {
  const [todos, setTodos] = useState([]);
  const [allTodos, setAllTodos] = useState(0);
  const [allComplete, setAllComplete] = useState(0)
  const putToDo = (value) => {
    if (value) {
      setTodos([...todos, { id: Date.now(), text: value, done: false }]);
      setAllTodos(allTodos +1)
    } else {
      alert("введите текст");
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id !== id) return todo;
        return {
          ...todo,
          done: !todo.done,
        };
      })
    );
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id == id));
    setAllTodos(allTodos -1)
  };
  const clearTodos = () =>{
    setTodos([]);
    setAllTodos(0)
  }
  return (
    <div className="wrapper">
      <div className="container">
        <h1 className="title">Todolist</h1>
        <Form putToDo={putToDo} />
        <ul className="todos">
          {todos.map((todo) => {
            return (
              <li
                className={todo.done ? "todo done" : "todo"}
                key={todo.id}
                onClick={() => toggleTodo(todo.id)}>
                {todo.text}
                <p
                  className="delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeTodo(todo.id);
                  }}>
                  удалить
                </p>
              </li>
            );
          })}
          <div className="info">
          <span>
            all todos:{allTodos}
          </span>
            <span>
            Compete:{allComplete}
          </span>
          </div>
          <button className="btn" onClick={clearTodos}>
            удалить все
          </button>
        </ul>
      </div>
    </div>
  );
}

export default App;
