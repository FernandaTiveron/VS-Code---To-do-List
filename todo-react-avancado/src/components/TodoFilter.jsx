import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoFilter() {
  const { filter, setFilter } = useContext(TodoContext);

  return (
    <div style={{ margin: "15px 0", display: "flex", gap: "10px" }}>
      <button
        onClick={() => setFilter("all")}
        style={{
          backgroundColor: filter === "all" ? "#1d4ed8" : "#2563eb",
        }}
      >
        Todas
      </button>

      <button
        onClick={() => setFilter("completed")}
        style={{
          backgroundColor: filter === "completed" ? "#1d4ed8" : "#2563eb",
        }}
      >
        Concluídas
      </button>

      <button
        onClick={() => setFilter("pending")}
        style={{
          backgroundColor: filter === "pending" ? "#1d4ed8" : "#2563eb",
        }}
      >
        Pendentes
      </button>
    </div>
  );
}

export default TodoFilter;