import { useState } from "react";
import { Check, Trash2, Plus, ListTodo  } from "lucide-react"; // icons
import './App.css'

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          <ListTodo size={40} /> To-Do List
        </h1>


        {/* Input */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={addTask}
            className="p-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Tasks */}
        <ul className="space-y-2">
          {tasks.length === 0 && (
            <p className="text-center text-gray-500">No tasks yet 🚀</p>
          )}

          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl shadow-sm"
            >
              <div
                onClick={() => toggleTask(task.id)}
                className={`flex items-center gap-2 cursor-pointer ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                <Check
                  className={`w-5 h-5 rounded-full border ${
                    task.completed ? "bg-green-500 text-white" : "text-gray-400"
                  }`}
                />
                <span>{task.text}</span>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={20} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
