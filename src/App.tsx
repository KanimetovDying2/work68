import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const App = () => {
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight text-center mb-8">
          ToDo List
        </h1>
        <TaskForm />
        <TaskList />
      </div>
    </div>
  );
};

export default App;
