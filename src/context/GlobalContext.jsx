import {
  collection,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
  where,
} from "firebase/firestore";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { firestore } from "../lib/firebase";
import AuthContext from "./AuthContext";

const GlobalContext = createContext();

export const GlobalContextProvider = ({ children }) => {
  const [outputData, setOutputData] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [RemovedItems, setRemovedItems] = useState([]);
  const timeoutRef = useRef();

  const { user } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      const q = query(
        collection(firestore, "users", user.uid, "notes"),
        where("isDeleted", "==", false),
        orderBy("date", "desc")
      );

      onSnapshot(q, (querySnapshot) => {
        setOutputData(
          querySnapshot.docs.map((doc) => ({
            ...doc.data(),
            date: doc.data().date ?? Timestamp.fromDate(new Date()),
            id: doc.id,
          }))
        );
      });
    })();
  }, []);

  return (
    <GlobalContext.Provider
      value={{
        outputData,
        setOutputData,
        showAlert,
        setShowAlert,
        RemovedItems,
        setRemovedItems,
        timeoutRef,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalContext;
