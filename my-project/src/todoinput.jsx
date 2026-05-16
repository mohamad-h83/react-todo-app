function TodoInput({ task, setTask, onAdd,incompleteCount }) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-5 text-violet-900">
        {" "}
        mamd todos 👀
      </h1>
      <h3>Double click to edit.</h3>
      <h2 className=" text-lg ">
        {incompleteCount} task{incompleteCount !== 1 && "s"} left{" "}
      </h2>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onAdd();
        }}
        type="text"
        placeholder="enter your task"
        className="shadow-md shadow-gray-500 p-1 rounded-md mr-2 outline-none"
      />
      <button
        onClick={onAdd}
        className=" w-32 p-1 mr-1 shadow-md shadow-gray-500 rounded-lg hover:bg-violet-950 duration-500 "
      >
        Add
      </button>
    </div>
  );
}

export default TodoInput;
