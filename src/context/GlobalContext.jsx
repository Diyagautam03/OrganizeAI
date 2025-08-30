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

  const [outputData, setOutputData] = useState(undefined);
  const [showAlert, setShowAlert] = useState(false);
  const [RemovedItems, setRemovedItems] = useState([]);
  const [apiKey, setApiKey] = useState("")
  const [showPopUp, setShowPopUp] = useState(false)
  const timeoutRef = useRef();

  const { user } = useContext(AuthContext);

  const notesLoading = outputData === undefined;

  useEffect(() => {
    const savedKey = localStorage.getItem("geminiApiKey");

    if (user && savedKey === null) {
      setShowPopUp(true)
    } else {
      setApiKey(savedKey)
    }
  }, [user])



  useEffect(() => {
    if (!user) return;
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
  }, [user]);

  return (
    <GlobalContext.Provider
      value={{
        notesLoading,
        outputData,
        setOutputData,
        showAlert,
        setShowAlert,
        RemovedItems,
        setRemovedItems,
        timeoutRef,
        showPopUp,
        setShowPopUp,
        apiKey,
        setApiKey
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalContext;
