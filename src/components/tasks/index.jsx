import { FaClipboardList } from "react-icons/fa";
import { MdZoomOutMap } from "react-icons/md";
import { SlOptions } from "react-icons/sl";

import AddTaskDialogBox from "./AddTaskDialogBox";
import Button from "./Button";
import TaskAccordion from "./TaskAccordion";
import { useContext } from "react";
import TaskContext from "../../context/TaskContext";
import { FaPlus } from "react-icons/fa6";
import NotesDialogBox from "../notes/NotesDialogBox";

export const HomeContainer = ({
  text,
  icon,
  children,
  showNotesDialog = false,
}) => {
  const Icon = icon;
  return (
    <div className="flex flex-col justify-center gap-5 flex-1 max-w-full">
      <div className=" flex gap-7 flex-col  border-gray-200 rounded-xl  p-7  bg-white border-1 max-w-full">
        <div className="flex justify-between ">
          <div className="flex gap-2 items-center ">
            <Icon className="text-primary" />
            <h1>{text}</h1>
          </div>
          <div className="flex gap-4 items-center ">
            {showNotesDialog ? (
              <NotesDialogBox isEdited={false}>
                <Button icon={<FaPlus />} />
              </NotesDialogBox>
            ) : (
              <AddTaskDialogBox isEdited={false}>
                <Button icon={<FaPlus />} />
              </AddTaskDialogBox>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

const MyTask = () => {
  const { tasks } = useContext(TaskContext);

  return (
    <HomeContainer icon={FaClipboardList} text="My Tasks">
      <TaskAccordion tasks={tasks} />
    </HomeContainer>
  );
};

export default MyTask;
