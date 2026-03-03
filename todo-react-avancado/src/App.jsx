import { useContext } from "react";
import { TodoContext } from "./context/TodoContext";
import "./App.css";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

function App() {
  const { todos } = useContext(TodoContext);

  const pendingCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  return (
    <div className="container">
      <h1 className="title">Todo Avançado</h1>

      <p>Total de tarefas: {todos.length}</p>
      <p>Tarefas pendentes: {pendingCount}</p>

      <TodoForm />
      <TodoFilter />
      <TodoList />
    </div>
  );
}

export default App;