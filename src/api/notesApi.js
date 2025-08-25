import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { firestore } from "../lib/firebase";

export async function fetchNotes(uid) {
  console.log(uid);
  const q = query(
    collection(firestore, "users", uid, "notes"),
    where("isDeleted", "==", false)
  );

  const querySnapshot = await getDocs(q);
  console.log(querySnapshot);
  return querySnapshot.docs.map((doc) => {
    return doc.data();
  });
}

export async function createNote(uid, data) {
  const collectionRef = doc(collection(firestore, "users", uid, "notes"));
  console.log(data);

  const res = {
    date: new Date(),
    noteState: data,
    isDeleted: false,
  };

  await setDoc(collectionRef, res);

  return {
    id: collectionRef.id,
    ...res,
  };
}
