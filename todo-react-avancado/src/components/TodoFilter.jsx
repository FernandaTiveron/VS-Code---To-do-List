import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoFilter() {
  const { filter, setFilter } = useContext(TodoContext);

  return (
    <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
      <button
        onClick={() => setFilter("all")}
        style={{ fontWeight: filter === "all" ? "bold" : "normal" }}
      >
        Todas
      </button>
      <button
        onClick={() => setFilter("completed")}
        style={{ fontWeight: filter === "completed" ? "bold" : "normal" }}
      >
        Concluídas
      </button>
      <button
        onClick={() => setFilter("pending")}
        style={{ fontWeight: filter === "pending" ? "bold" : "normal" }}
      >
        Pendentes
      </button>
    </div>
  );
}