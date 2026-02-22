import { useState } from "react";

// const todo = [];
function Input() {
  const [task, setTask] = useState("");
  const [todo, setTodos] = useState([]);
  /* ----------------handle Input ------------*/
  function handleSubmit(e) {
    e.preventDefault();
    if (task.trim() === "") return;
    setTodos((prev) => [...prev, { id: Date.now(), text: task }]);
    console.log(todo);
    setTask("  ");
  }
  /* -----------------Handle the button----------*/
  function handleRemove(id) {
    setTodos(todo.filter((todo) => id !== todo.id));
  }
  /* -----------------display the UI ------------*/
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          value={task.trim()}
          placeholder="Task ...."
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ol>
        {todo.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleRemove(todo.id)}>Remove</button>
          </li>
        ))}
      </ol>
    </>
  );
}
// -----------------Export  the app -------------
export default function App() {
  return (
    <>
      <h1>Todo list</h1>
      <Input />
    </>
  );
}
