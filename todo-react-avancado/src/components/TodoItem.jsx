import React, { useContext, memo, useCallback } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useContext(TodoContext);

  // Evita recriação da função a cada render,
  // contribuindo para otimização da lista.
  const handleToggle = useCallback(() => toggleTodo(todo.id), [toggleTodo, todo.id]);
  const handleRemove = useCallback(() => removeTodo(todo.id), [removeTodo, todo.id]);

  // Estilização inline usada por simplicidade e foco na lógica da aplicação.
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "8px",
        textDecoration: todo.completed ? "line-through" : "none",
      }}
    >
      <span onClick={handleToggle} style={{ cursor: "pointer" }}>
        {todo.text}
      </span>
      <button onClick={handleRemove} style={{ marginLeft: "12px" }}>
        ❌
      </button>
    </li>
  );
}

// Evita re-renderização desnecessária quando a prop não muda.
export default memo(TodoItem);