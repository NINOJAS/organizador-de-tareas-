import { useState } from "react";

function TaskCard({ task, onToggleTask, onDeleteTask }) {
  const [isHovered, setIsHovered] = useState(false);
  const displayText = task.text || task.title || "Sin título";
  const displayDescription = task.description || "";

  const gradients = [
    "from-purple-500/20 to-pink-500/20",
    "from-cyan-500/20 to-blue-500/20",
    "from-orange-500/20 to-yellow-500/20",
    "from-green-500/20 to-emerald-500/20",
    "from-red-500/20 to-rose-500/20",
    "from-indigo-500/20 to-purple-500/20",
    "from-blue-500/20 to-cyan-500/20",
    "from-pink-500/20 to-rose-500/20",
  ];

  const borders = [
    "border-purple-500/50",
    "border-cyan-500/50",
    "border-orange-500/50",
    "border-green-500/50",
    "border-red-500/50",
    "border-indigo-500/50",
    "border-blue-500/50",
    "border-pink-500/50",
  ];

  const index = task.id % gradients.length;

  return (
    <div
      className={`bg-gradient-to-br ${gradients[index]} backdrop-blur-sm rounded-xl p-5 border ${borders[index]} shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl animate-fade-in`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed || false}
          onChange={() => onToggleTask(task.id)}
          className="w-5 h-5 mt-1 cursor-pointer accent-purple-500 rounded"
        />

        <div className="flex-1">
          <h3
            className={`text-lg font-semibold text-white mb-2 transition-all ${task.completed ? "line-through opacity-60" : ""}`}
          >
            {displayText}
          </h3>

          {displayDescription && (
            <p
              className={`text-gray-300 text-sm leading-relaxed ${task.completed ? "opacity-60" : ""}`}
            >
              {displayDescription}
            </p>
          )}

          <div className="mt-3">
            {task.completed ? (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded-full">
                <span>✅</span> Completada
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-500/20 text-yellow-300 text-xs rounded-full">
                <span>⏳</span> Pendiente
              </span>
            )}
          </div>
        </div>

        <button
          className={`text-gray-400 hover:text-red-400 transition-all p-1 rounded-lg hover:bg-red-500/10 ${isHovered ? "opacity-100" : "opacity-70"}`}
          onClick={() => onDeleteTask(task.id)}
          title="Eliminar tarea"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
