import { createContext, useContext, useEffect, useState } from "react";

import { collection, onSnapshot } from "firebase/firestore";
import { firestore } from "../lib/firebase";
import AuthContext from "./AuthContext";

const TaskContext = createContext();

export const TaskContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState(undefined);
  const { user } = useContext(AuthContext);

  const taskLoading = tasks === undefined;

  useEffect(() => {
    if (!user) return;

    const TasksCollection = collection(firestore, "users", user.uid, "tasks");
    const unsubscribe = onSnapshot(TasksCollection, (snapshot) => {
      setTasks(
        snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))
      );
    });
    return () => {
      unsubscribe();
    };

  }, [user]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        taskLoading
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskContext;
