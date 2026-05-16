import TodoItem from "./TodoItem";
function TodoList({
  todos,
  onDelete,
  onToggle,
  editingId,
  editText,
  setEditingId,
  setEditText,
  onEditSave,
}) {
  return (
    <ul className="text-lg text-violet-800 font-light font-serif">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          editingId={editingId}
          editText={editText}
          setEditingId={setEditingId}
          setEditText={setEditText}
          onEditSave={onEditSave}
        />
      ))}
    </ul>
  );
}

export default TodoList;