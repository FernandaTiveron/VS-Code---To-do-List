import { createContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useLocalStorage("filter", "all");

  const addTodo = useCallback((text) => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    // Geração simples de ID para a atividade.
    // Em produção, o ideal seria utilizar um gerador único (ex: uuid).
    ]);
  }, [setTodos]);

  const removeTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, [setTodos]);

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);

  // Memoiza a lista filtrada para evitar recálculo desnecessário
  // quando apenas outros estados forem atualizados.
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "completed":
        return todos.filter((todo) => todo.completed);
      case "pending":
        return todos.filter((todo) => !todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // Centraliza estado e ações do contexto.
  // Mantém responsabilidade única para gerenciamento das tarefas.
  const value = {
    todos,
    filteredTodos,
    addTodo,
    removeTodo,
    toggleTodo,
    filter,
    setFilter,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}