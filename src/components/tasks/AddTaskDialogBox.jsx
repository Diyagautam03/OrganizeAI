import { collection, doc, setDoc, updateDoc } from "firebase/firestore";
import { Dialog } from "radix-ui";
import { useContext, useMemo, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import AuthContext from "../../context/AuthContext";
import { firestore } from "../../lib/firebase";
import Button from "./Button";
import { DatePicker } from "./DatePicker";
import { DropdownMenuRadioGroupDemo } from "./DropdownMenu";
import { RadioGroupDemo } from "./RadioGroup";

const INITIAL_DATA = {
  name: "",
  status: "inprogress",
  priority: "",
  date: new Date(),
};

const AddTaskDialogBox = ({ isEdited, id, task, children }) => {
  const taskMemo = useMemo(() => task, [task]);
  const [data, setData] = useState(taskMemo ?? INITIAL_DATA);

  const [open, setOpen] = useState(false);

  const { user } = useContext(AuthContext);

  const handleChange = (key, value) => {
    setData({
      ...data,
      [key]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.priority || !data.date) {
      alert("Please fill all the fields!");
      return;
    }

    const collectionRef = doc(
      collection(firestore, "users", user.uid, "tasks")
    );

    isEdited
      ? await updateDoc(doc(firestore, "users", user.uid, "tasks", id), data)
      : await setDoc(collectionRef, data);

    setOpen(false);
    setData(INITIAL_DATA);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="DialogOverlay" />
        <Dialog.Content className="DialogContent">
          <Dialog.Title className="DialogTitle">Tasks</Dialog.Title>
          <Dialog.Description className="DialogDescription">
            Add your task details here-
          </Dialog.Description>
          <fieldset className="Fieldset">
            <label className="Label" htmlFor="name">
              Task Name
            </label>
            <input
              className="Input"
              id="name"
              name="name"
              placeholder="meetings..."
              value={data.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </fieldset>
          <fieldset className="Fieldset">
            <label className="Label" htmlFor="status">
              Status
            </label>
            <DropdownMenuRadioGroupDemo
              value={data.status}
              onValueChange={(value) => handleChange("status", value)}
            />
          </fieldset>
          <fieldset className="Fieldset">
            <label className="Label" htmlFor="priority">
              Priority
            </label>
            <RadioGroupDemo
              options={[
                {
                  value: "high",
                  label: "High",
                },
                {
                  value: "low",
                  label: "Low",
                },
              ]}
              name="Priority"
              value={data.priority}
              onValueChange={(value) => handleChange("priority", value)}
            />
          </fieldset>
          <DatePicker
            value={data.date}
            onChange={(value) => handleChange("date", value)}
          />
          <div
            style={{
              display: "flex",
              marginTop: 25,
              justifyContent: "flex-end",
            }}
          >
            <button onClick={handleSubmit} className="Button green">
              {isEdited === true ? "Save Changes" : "Add Task"}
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
export default AddTaskDialogBox;
