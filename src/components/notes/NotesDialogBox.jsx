import React, { useState, useContext } from "react";
import Input from "./Input";
import { v4 as uuidv4 } from "uuid";
import { ImParagraphCenter } from "react-icons/im";
import { MdDescription, MdOutlineDescription } from "react-icons/md";
import { FaLink, FaPlus } from "react-icons/fa6";
import { FaImage } from "react-icons/fa6";
import { FaList } from "react-icons/fa6";
import { IoMdColorPalette } from "react-icons/io";
import GlobalContext from "../../context/GlobalContext";
import AuthContext from "../../context/AuthContext";
import { collection, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { firestore } from "../../lib/firebase";
import { RxCross1 } from "react-icons/rx";
import Button from "../tasks/Button";
import { Dialog } from "radix-ui";
import { MdEdit } from "react-icons/md";

const INITIAL_DATA = {
  noteState: [
    {
      id: uuidv4(),
      type: "heading",
      value: "",
    },
    {
      id: uuidv4(),
      type: "title",
      value: "",
    },
  ],
};

const AddButtonsIcons = {
  paragraph: <ImParagraphCenter />,
  description: <MdOutlineDescription />,
  link: <FaLink />,
  image: <FaImage />,
  color: <IoMdColorPalette />,
  list: <FaList />,
};

const NotesDialogBox = ({ isEdited, note, id, children }) => {
  const [data, setData] = useState(note ?? INITIAL_DATA);

  const [open, setOpen] = useState(false);

  const { user } = useContext(AuthContext);

  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log(data);

    if (!data.noteState || !data.noteState) {
      alert("Please fill all the fields!");
      return;
    }
    const collectionRef = collection(firestore, "users", user.uid, "notes");
    const docRef = isEdited ? doc(collectionRef, id) : doc(collectionRef);
    await setDoc(
      docRef,
      {
        date: serverTimestamp(),
        noteState: data.noteState,
        isDeleted: false,
      },
      {
        merge: true,
      }
    );
    setOpen(false);

    resetData();
  };

  const resetData = () => {
    setData(INITIAL_DATA);
  };

  const handleChange = (e) => {
    const newData = data.noteState.map((item) => {
      return item.id === e.target.id
        ? {
          ...item,
          value: e.target.value,
        }
        : item;
    });

    setData({ ...data, noteState: newData });
  };

  const inputHandler = (type, parentId) => {
    setData({
      ...data,
      noteState: [
        ...data.noteState,
        {
          id: uuidv4(),
          type,
          value: "",
          ...(parentId ? { parentId } : {}),
        },
      ],
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="DialogOverlay" />
        <Dialog.Content
          style={{ width: "100%" }}
          className="DialogContent note"
        >
          <Dialog.Title className="DialogTitle">Notes</Dialog.Title>
          <Dialog.Description className="DialogDescription">
            Add your notes details here
          </Dialog.Description>

          <form
            id="noteForm"
            className="max-h-full overflow-hidden flex-1"
            onSubmit={handleSubmit}
          >
            <div className="overflow-y-auto overflow-x-hidden h-full space-y-2 pb-4">
              {data.noteState
                .filter((e) => !e.parentId)
                .map((item) => {
                  return (
                    <Input
                      key={item.id}
                      type={item.type}
                      value={item.value}
                      parentId={item.parentId}
                      id={item.id}
                      onInputChange={handleChange}
                      data={data.noteState}
                      setData={setData}
                      inputHandler={inputHandler}
                    />
                  );
                })}
            </div>
          </form>
          <div className="flex justify-between items-center pt-2">
            <div className="flex gap-12 py-3 px-4 border-1 rounded-lg">
              {Object.keys(AddButtonsIcons).map((type) => {
                return (
                  (type === "color" &&
                    Boolean(
                      data.noteState.find((item) => item.type === "color")
                    )) || (
                    <button
                      key={type}
                      type="button"
                      className="cursor-pointer text-xl text-gray-400 hover:text-primary"
                      onClick={() => inputHandler(type)}
                    >
                      {AddButtonsIcons[type]}
                    </button>
                  )
                );
              })}
            </div>

            <button form="noteForm" className="Button green" type="submit">
              {isEdited ? "Save Changes" : "+Add Note"}
            </button>
          </div>

          <Dialog.Close asChild>
            <Button
              className="IconButton"
              aria-label="Close"
              icon={<RxCross1 />}
            />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default NotesDialogBox;
