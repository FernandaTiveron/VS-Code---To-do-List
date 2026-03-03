import { useState } from "react"

function TodoList() {
  const [todos, setTodos] = useState([]) // ← PRECISA ter []

  const [input, setInput] = useState("")

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false
    }

    setTodos([...todos, newTodo])
    setInput("")
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div>
      <p>Total: {todos.length}</p>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              className={todo.completed ? "completed" : ""}
              style={{ cursor: "pointer", marginRight: "10px" }}
            >
              {todo.text}
            </span>
            <button onClick={() => removeTodo(todo.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList