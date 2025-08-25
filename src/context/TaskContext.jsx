import { createContext, useContext, useEffect, useState } from "react";

import { collection, onSnapshot } from "firebase/firestore";
import { firestore } from "../lib/firebase";
import AuthContext from "./AuthContext";

const TaskContext = createContext();

export const TaskContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext);
  const TasksCollection = collection(firestore, "users", user.uid, "tasks");

  useEffect(() => {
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
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskContext;
