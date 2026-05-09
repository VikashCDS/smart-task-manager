import { useState } from "react";

function TaskInput({ addTask }) {

  const [title, setTitle] = useState("");

  const handleSubmit = () => {

    if (!title.trim()) return;

    addTask(title);

    setTitle("");
  };

  return (
    <div className="flex gap-3 mb-6">

      <input
        type="text"
        placeholder="Enter task..."
        className="flex-1 border border-gray-300 px-4 py-2 rounded-lg"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Add Task
      </button>

    </div>
  );
}

export default TaskInput;