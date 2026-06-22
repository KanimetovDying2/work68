import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const App = () => {
  return (
    <div>
      <h1>ToDo List</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
};

export default App;
