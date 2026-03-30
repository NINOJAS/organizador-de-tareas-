import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";

function App() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent animate-fade-in">
            📋 Organizador de Tareas
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            Organiza tus tareas de manera eficiente
          </p>
        </div>

        <div className="space-y-8">
          <TaskForm />
          <TaskList />
        </div>
      </div>
    </div>
  );
}

export default App;
