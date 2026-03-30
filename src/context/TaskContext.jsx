import React, { createContext, useState, useContext } from "react";
import { tasks as initialTasks } from "../Components/tasks";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(initialTasks);

  // Acepta dos parámetros
  const addTask = (taskText, taskDescription = "") => {
    console.log("Agregando tarea:", { taskText, taskDescription });

    const newTask = {
      id: Date.now(),
      title: taskText,
      text: taskText,
      description: taskDescription, // ✅ Ahora taskDescription está definido
      completed: false,
    };

    console.log("Nueva tarea creada:", newTask);
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const value = {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks debe ser usado dentro de un TaskProvider");
  }
  return context;
};

export default TaskContext;
