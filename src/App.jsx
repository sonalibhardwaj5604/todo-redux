import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, toggleTask, deleteTask } from "./features/todos/todosSlice";

function App() {
  const [input, setInput] = useState("");
  const todos = useSelector(state => state.todos.items);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch(addTask(input));
    setInput("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Redux Todo List</h1>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => dispatch(toggleTask(todo.id))}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: 10
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => dispatch(deleteTask(todo.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;