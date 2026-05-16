function TodoItem({todo, onDelete, onToggle,onEditSave,setEditingId, setEditText,editingId,editText}) {
    return(
        <li
            onDoubleClick={() => {
              setEditingId(todo.id);
              setEditText(todo.text);
            }}
            className={` flex items-center gap-2 mt-1 border-b-2 cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
            
          >
            {editingId === todo.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onEditSave(todo.id);
                }}
                onBlur={() => onEditSave(todo.id)}
                autoFocus
              />
            ) : (
              <span>{todo.text}</span>
            )}
            <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
            <button
              className=""
              onClick={(e) => {
                e.stopPropagation();
                onDelete(todo.id);
              }}
            >
              ❌
            </button>
          </li>
    )
    
}
export default TodoItem;

{/* <li
            onDoubleClick={() => {
              setEditingId(todo.id);
              setEditText(todo.text);
            }}
            className={` flex items-center gap-2 mt-1 border-b-2 cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
            key={todo.id}
          >
            {editingId === todo.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleEditSave(todo.id);
                }}
                onBlur={() => handleEditSave(todo.id)}
                autoFocus
              />
            ) : (
              <span>{todo.text}</span>
            )}
            <input type="checkbox" checked={todo.completed} onClick={() => handleComplete(todo.id)} />
            <button
              className=""
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(todo.id);
              }}
            >
              ❌
            </button>
          </li> */}