import { useState, useEffect } from "react";
import "./App.css";
import TodoInput from "./todoinput";
import TodoList from "./TodoList";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : [];
});
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleAdd() {
    if (!task.trim()) return;

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: task, completed: false },
    ]);

    setTask("");
  }
  function handleComplete(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }
  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }
  const incompleteCount = todos.filter((todo) => !todo.completed).length;
  function handleEditSave(id) {
    if (!editText.trim()) {
      setEditingId(null);
      return;
    }

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: editText } : todo)),
    );

    setEditingId(null);
  }

  return (
    <div>
      <TodoInput
        task={task}
        setTask={setTask}
        onAdd={handleAdd}
        incompleteCount={incompleteCount}
      />

      <TodoList
        todos={todos}
        onDelete={handleDelete}
        onToggle={handleComplete}
        editingId={editingId}
        editText={editText}
        setEditingId={setEditingId}
        setEditText={setEditText}
        onEditSave={handleEditSave}
      />
    </div>
  );
}

export default App;
