import { deleteDoc, doc } from "firebase/firestore";
import { firestore } from "../../lib/firebase";
import AddTaskDialogBox from "./AddTaskDialogBox";
import Tag from "./Tag";
import { MdDelete, MdEdit } from "react-icons/md";
import Button from "./Button";
import AuthContext from "../../context/AuthContext";
import { useContext } from "react";

const TagBg = {
  high: "#ffc1c1",
  low: "#f3f5f7",
};

const TableRow = ({ name, priority, due, id, task, color }) => {
  const { user } = useContext(AuthContext);

  const dateOptions = {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  };
  due =
    due instanceof Date
      ? due.toLocaleDateString("en-IN", dateOptions)
      : due.toDate().toLocaleDateString("en-IN", dateOptions);

  const deleteTask = async (id) => {
    await deleteDoc(doc(firestore, "users", user.uid, "tasks", id));
  };

  return (
    <>
      <td className=" py-4 flex items-center gap-2">
        <div className="h-2 w-2 " style={{ backgroundColor: color }}></div>
        {name}
      </td>
      <td>
        <Tag text={priority} bgColor={TagBg[priority]} />
      </td>
      <td className="text-gray-500">{due}</td>
      <td className="gap-7">
        {/* <button onClick={editTask}>edit</button> */}
        <div className="flex h-full items-center gap-2">
          <AddTaskDialogBox isEdited={true} id={id} task={task}>
            <Button
              icon={
                <MdEdit className="size-5 text-gray-400 hover:text-green-400" />
              }
            />
          </AddTaskDialogBox>
          <button type="button" onClick={() => deleteTask(id)}>
            <MdDelete className="size-5 text-gray-400 hover:text-red-400" />
          </button>
        </div>
      </td>
    </>
  );
};
export default TableRow;
