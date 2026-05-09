function TaskItem({ task, toggleTask, deleteTask }) {

  return (
    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm">

      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <div>

          <p
            className={`font-medium ${
              task.completed
                ? "line-through text-gray-400"
                : ""
            }`}
          >
            {task.title}
          </p>

          <span
            className={`text-xs px-2 py-1 rounded-full ${
              task.priority === "High"
                ? "bg-red-100 text-red-600"

                : task.priority === "Medium"
                ? "bg-yellow-100 text-yellow-600"

                : "bg-green-100 text-green-600"
            }`}
          >
            {task.priority} Priority
          </span>

        </div>

      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
      >
        Delete
      </button>

    </div>
  );
}

export default TaskItem;