// import { useState } from "react";
import { useContext } from "react";
import GlobalContext from "../context/GlobalContext";
import { collection, doc, setDoc } from "firebase/firestore";
import { firestore } from "../lib/firebase";
import AuthContext from "../context/AuthContext";

export const useUndo = () => {
  const {
    outputData,
    setOutputData,
    RemovedItems,
    setRemovedItems,
    showAlert,
    setShowAlert,
    timeoutRef,
  } = useContext(GlobalContext);

  const { user } = useContext(AuthContext);

  const removeNote = async (note, id) => {

    const remNotes = outputData.filter((item) => item !== note);
    console.log("remainingnotes", remNotes)
    setOutputData(remNotes);
    setRemovedItems([...RemovedItems, note]);
    setShowAlert(true);

    const collectionRef = collection(firestore, "users", user.uid, "notes");
    const docRef = doc(collectionRef, id);

    await setDoc(
      docRef,
      {
        isDeleted: true,
      },
      {
        merge: true,
      }
    );

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setShowAlert(false);
      setRemovedItems([]);
    }, 10000);
  };

  // console.log("removeitems", RemovedItems)
  console.log("outputdata", outputData)

  const handleUndo = async () => {
    if (RemovedItems.length > 0) {
      setOutputData([...outputData, ...RemovedItems]);
      setShowAlert(false);
      setRemovedItems([])
      for (const items of RemovedItems) {
        const collectionRef = collection(firestore, "users", user.uid, "notes");
        const docRef = doc(collectionRef, items.id);

        await setDoc(
          docRef,
          {
            isDeleted: false,
          },
          {
            merge: true,
          }
        );
      }
    }
  };


  return {
    handleUndo,
    removeNote,
    showAlert,
    RemovedItems,
  };
};
