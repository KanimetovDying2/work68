import { useEffect } from "react";
import { deleteTask, fetchTasks, updateTaskStatus } from "../store/taskSlice";
import type { RootState } from "../store/store";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";

const TaskList = () => {
  const dispatch = useAppDispatch();
  const { tasks, loading, error } = useAppSelector(
    (state: RootState) => state.tasks,
  );

  useEffect(() => {
    dispatch(fetchTasks());
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const sortedTasks = [...tasks].sort(
    (a, b) => Number(a.completed) - Number(b.completed),
  );

  return (
    <div>
      <h2>Task List</h2>
      <ul>
        {sortedTasks.map((task) => (
          <li key={task.id}>
            {task.title}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() =>
                dispatch(
                  updateTaskStatus({ id: task.id, completed: task.completed }),
                )
              }
            />
            <button
              type="button"
              onClick={() => dispatch(deleteTask({ id: task.id }))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
