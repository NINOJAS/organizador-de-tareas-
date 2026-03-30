import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";

function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTasks();

  if (tasks.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 text-center border border-gray-700 animate-fade-in">
        <div className="text-6xl mb-4">🎯</div>
        <p className="text-gray-300 text-xl mb-2">¡No hay tareas aún!</p>
        <p className="text-gray-500">
          Comienza agregando tu primera tarea usando el formulario
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
