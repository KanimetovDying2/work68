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
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
};

export default TaskForm;
