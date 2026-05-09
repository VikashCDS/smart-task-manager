import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // Fetch Tasks
  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    if (!title.trim()) return;

    await axios.post(`${API}/tasks`, { title });

    setTitle("");
    fetchTasks();
  };

  // Toggle Task
  const toggleTask = async (id) => {
    await axios.put(`${API}/tasks/${id}`);
    fetchTasks();
  };

  // Delete Task
  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`);
    fetchTasks();
  };

  // Progress
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl p-8">

        {/* Heading */}
        <div className="text-center mb-8">

          <h1 className="text-5xl font-extrabold text-gray-800 mb-2">
            Smart Task Manager
          </h1>

          <p className="text-gray-500 text-lg">
            Organize your work beautifully
          </p>

        </div>

        {/* Input */}
        <div className="flex gap-3 mb-8">

          <input
            type="text"
            placeholder="Enter your task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-5 py-3 rounded-2xl border border-gray-300 outline-none focus:ring-4 focus:ring-purple-300 text-lg"
          />

          <button
            onClick={addTask}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-transform text-white px-6 py-3 rounded-2xl font-semibold shadow-lg"
          >
            Add Task
          </button>

        </div>

        {/* Progress Section */}
        <div className="mb-8">

          <div className="flex justify-between mb-2">

            <span className="font-semibold text-gray-700">
              Progress
            </span>

            <span className="font-bold text-purple-600">
              {progress}%
            </span>

          </div>

          <div className="w-full bg-gray-200 h-5 rounded-full overflow-hidden">

            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>

          </div>

        </div>

        {/* Task List */}
        <div className="space-y-4">

          {tasks.length === 0 ? (

            <div className="text-center py-10 text-gray-500 text-lg">
              No Tasks Added Yet 🚀
            </div>

          ) : (

            tasks.map((task) => (

              <div
                key={task.id}
                className="bg-white shadow-md border border-gray-100 rounded-2xl p-5 flex items-center justify-between hover:shadow-xl transition-shadow"
              >

                {/* Left */}
                <div className="flex items-center gap-4">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 accent-purple-500"
                  />

                  <div>

                    <p
                      className={`text-lg font-medium ${
                        task.completed
                          ? "line-through text-gray-400"
                          : "text-gray-800"
                      }`}
                    >
                      {task.title}
                    </p>

                    {/* Priority Badge */}
                    <span
                      className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-semibold ${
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

                {/* Delete Button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow-md transition"
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default App;