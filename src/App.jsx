import { useState, useReducer } from "react";

function Input() {
  const [task, setTask] = useState("");
  const [todos, dispatch] = useReducer(reducerFunction, []);

  function handleSubmit(e) {
    e.preventDefault();
    dispatch({
      type: "submit",
      text: task,
      id: Date.now(),
    });
    setTask("");
  }
  /* -----------------Handle the remove button----------*/

  function handleRemove(id) {
    dispatch({
      type: "remove-list",
      taskId: id,
    });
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
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleRemove(todo.id)}>Remove</button>
          </li>
        ))}
      </ol>
    </>
  );
}
/*-----------------The ReducerFunction -------------------------*/
function reducerFunction(todos, action) {
  if (action.type === "remove-list") {
    console.log("reducer Function clicked");
    return todos.filter((todo) => todo.id !== action.taskId);
  } else if (action.type === "submit") {
    if (action.text.trim)
      return [...todos, { id: action.id, text: action.text }];
  }
}
// -----------------Export  the app -------------
export default function App() {
  return (
    <>
      <h1>Todo List</h1>
      <Input />
    </>
  );
}
