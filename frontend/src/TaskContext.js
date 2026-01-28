import { createContext, useState } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [refreshTasks, setRefreshTasks] = useState(false);

  const triggerRefresh = () => {
    setRefreshTasks((prev) => !prev);
  };

  return (
    <TaskContext.Provider value={{ refreshTasks, triggerRefresh }}>
      {children}
    </TaskContext.Provider>
  );
}
