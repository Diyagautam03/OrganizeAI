// import { v4 as uuidv4 } from "uuid";
import { useContext, useState } from "react";
import { FaSearch, FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";
import GlobalContext from "../../context/GlobalContext";
import { AnimatePresence, motion } from "motion/react";
import NotesAccordion, { NotesSkeleton } from "./NotesAccordion";

const NotesRenderer = ({ showFilters = false }) => {
  const [value, setValue] = useState("");
  const [sort, setsort] = useState(false);
  const { outputData, notesLoading } = useContext(GlobalContext);

  const handleSort = () => {
    setsort((prev) => !prev);
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  if (notesLoading) {
    return <div className="flex gap-5 flex-col flex-1 max-w-full">
      {
        Array.from({ length: 10 }).map((_, index) => (
          <NotesSkeleton key={index} />
        ))
      }
    </div>
  }

  return (
    <div className="flex gap-5 flex-col flex-1 max-w-full">
      {showFilters && (
        <div className="flex items-center gap-2 justify-between">
          <div className="flex items-center rounded-2xl contain-paint border-1 focus:border-transparent focus-within:outline-2 outline-primary/20">
            <FaSearch className="text-gray-400 top-5 right-4 border-none order-2 mr-4" />
            <input
              type="text"
              placeholder="search note..."
              className="bg-white text-black p-3 max-w-100 w-full sm:text-base focus:outline-none"
              onChange={handleChange}
            />
          </div>

          <button
            className="bg-white min-h-12 min-w-12 rounded-full flex justify-center items-center border-1 border-gray-300 hover:border-tertiary"
            onClick={handleSort}
          >
            {sort ? (
              <FaSortAmountDown className="text-gray-400 text-xl  " />
            ) : (
              <FaSortAmountUp className="text-gray-400 text-xl" />
            )}
          </button>
        </div>
      )}
      <div className="flex flex-col justify-items-center gap-2 rounded-xl">
        <AnimatePresence>
          {outputData?.length > 0
            ? outputData
              .filter((note) =>
                note.noteState.some((ele) => ele.value.includes(value))
              )
              .sort((a, b) =>
                sort
                  ? new Date(b.date.toDate()) - new Date(a.date.toDate())
                  : new Date(a.date.toDate()) - new Date(b.date.toDate())
              )
              .map((note, index) => {
                return (
                  <NotesAccordion
                    key={note.id}
                    note={note}
                    value={value}
                    index={index}
                  />
                );
              })
            : (
              <div>
                No Notes
              </div>
            )}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default NotesRenderer;
