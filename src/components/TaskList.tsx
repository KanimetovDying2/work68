import { useEffect } from "react";
import { deleteTask, fetchTasks, updateTaskStatus } from "../store/taskSlice";
import type { RootState } from "../store/store";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import Spinner from "./Spinner";

const TaskList = () => {
  const dispatch = useAppDispatch();
  const { tasks, loading, error } = useAppSelector(
    (state: RootState) => state.tasks,
  );

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);
  if (loading) {
    return (
      <div>
        <Spinner />
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const sortedTasks = [...tasks].sort(
    (a, b) => Number(a.completed) - Number(b.completed),
  );

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">
        Task List
      </h2>
      {sortedTasks.length === 0 ? (
        <p className="text-slate-400 text-center py-4">
          No tasks yet. Add them.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {sortedTasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                task.completed
                  ? "bg-slate-50 border-slate-100 opacity-85"
                  : "bg-white border-slate-200"
              }`}
            >
              <span
                className={`text-slate-700 font-medium break-all pr-2 ${task.completed ? "line-through text-slate-400" : ""}`}
              >
                {task.title}
              </span>
              <div className="flex items-center gap-4 shrink-0">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() =>
                    dispatch(
                      updateTaskStatus({
                        id: task.id,
                        completed: task.completed,
                      }),
                    )
                  }
                  className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => dispatch(deleteTask({ id: task.id }))}
                  className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-sm font-medium rounded-md transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
