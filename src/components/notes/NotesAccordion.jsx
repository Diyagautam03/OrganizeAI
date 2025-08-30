import { Accordion } from "radix-ui";
import { MdDelete, MdEdit } from "react-icons/md";
import { useUndo } from "../../hooks/useUndo";
import { AccordionContent, AccordionTrigger } from "../ui/Accordion";
import Note, { SearchHighlightRenderer } from "./Note";
import NotesDialogBox from "./NotesDialogBox";
import Button from "../tasks/Button";

import { motion } from "motion/react";
import { Skeleton } from "../ui/skeleton";

const NotesAccordion = ({ note, index, value }) => {

  const { removeNote } = useUndo();

  return (
    <Accordion.Root className="AccordionRoot" type="single" collapsible>
      <Accordion.Item className="AccordionItem" value="item-1">
        <motion.div layout>
          <motion.div
            transition={{ delay: index * 0.05 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white  rounded-lg"
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 p-2 relative text-black items-center overflow-hidden w-full max-w-full">
              <AccordionTrigger
                actionButtons={
                  <div className="flex gap-3 ml-auto">
                    <button
                      className="cursor-pointer text-xl hover:text-red-401 text-gray-400"
                      type="button"
                      onClick={() => removeNote(note, note.id)}
                    >
                      <MdDelete />
                    </button>
                    <NotesDialogBox isEdited={true} note={note} id={note.id}>
                      <Button
                        icon={<MdEdit />}
                        className=" cursor-pointer text-lg text-gray-400 hover:text-green-400 "
                      />
                    </NotesDialogBox>
                  </div>
                }
                className="flex items-center gap-3 max-w-full w-full h-full"
              >
                <div
                  className="mr-2 min-h-[1lh] h-full  min-w-2 rounded-full"
                  style={{
                    backgroundColor:
                      note.noteState.find((item) => item.type === "color")
                        ?.value || "transparent",
                  }}
                ></div>

                <h1 className="text-2xl items-center max-w-full truncate">
                  {SearchHighlightRenderer(
                    value,
                    note.noteState.find((e) => e.type === "heading").value
                  )}
                </h1>
              </AccordionTrigger>
            </div>

            <AccordionContent className="mx-5 border-t-1">
              <div className="py-2">
                <Note key={index} note={note.noteState} searchValue={value} />
              </div>
            </AccordionContent>
          </motion.div>
        </motion.div>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export const NotesSkeleton = () => {
  return <Skeleton className="h-[2lh] p-8 w-full rounded-lg" />;
};
export default NotesAccordion;
