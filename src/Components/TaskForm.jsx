import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      addTask(title, description);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 animate-slide-up">
      <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-6">
        ✨ Crear Nueva Tarea
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="block text-gray-300 font-medium mb-2 text-sm uppercase tracking-wide">
            Título de la tarea
          </label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            placeholder="Ej: Aprender React avanzado"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-300 font-medium mb-2 text-sm uppercase tracking-wide">
            Descripción
          </label>
          <textarea
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
            placeholder="Describe los detalles de tu tarea..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all font-semibold transform hover:scale-[1.02] shadow-lg"
        >
          🚀 Agregar Tarea
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
