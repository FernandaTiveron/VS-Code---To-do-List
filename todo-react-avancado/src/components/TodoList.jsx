import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { filteredTodos } = useContext(TodoContext);

  if (!filteredTodos.length) return <p>Nenhuma tarefa</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}