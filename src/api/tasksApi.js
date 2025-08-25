import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { firestore } from "../lib/firebase";

export async function fetchTasks(uid, status, priority, all) {
  console.log(uid);

  const queries = [];

  if (!all && status) {
    queries.push(where("status", "==", status));
  }

  if (!all && priority) {
    queries.push(where("priority", "==", priority));
  }

  const q = query(collection(firestore, "users", uid, "tasks"), ...queries);

  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    return doc.data();
  });
}

export async function createTask(uid, name, status, priority, deadline) {
  const collectionRef = doc(collection(firestore, "users", uid, "tasks"));

  const res = {
    name: name,
    status: status,
    priority: priority,
    date: new Date(deadline),
  };
  console.log(name, status, priority, deadline);
  await setDoc(collectionRef, res);

  return [
    {
      id: collectionRef.id,
      ...res,
    },
  ];
}
