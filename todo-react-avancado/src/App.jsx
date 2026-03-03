import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <TodoProvider>
      <div style={{ maxWidth: "500px", margin: "40px auto", padding: "0 20px" }}>
        <h1>Todo List Avançado</h1>
        <TodoForm />
        <TodoFilter />
        <TodoList />
      </div>
    </TodoProvider>
  );
}