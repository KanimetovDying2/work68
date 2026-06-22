import { useState } from "react";
import { createTask } from "../store/taskSlice";
import { useAppDispatch } from "../hooks/hooks";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = title.trim();

    if (trimmed) {
      dispatch(createTask({ title: trimmed }));
      setTitle("");
    }
  };
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 max-w-xl mx-auto mb-6">
      <form onSubmit={handleSubmit} className="flex gap-4">
        <label className="flex-1">
          <span className="block text-sm font-medium text-slate-700 mb-1">
            Task title
          </span>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-800 placeholder-slate-400"
          />
        </label>
        <button
          type="submit"
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm cursor-pointer"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
