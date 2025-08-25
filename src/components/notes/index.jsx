import { FiEdit } from "react-icons/fi";
import { HomeContainer } from "../tasks";
import NotesRenderer from "./NotesRenderer";
import Undo from "./Undo";

const ICON = FiEdit;

const MyNotes = ({ showFilters }) => {
  return (
    <HomeContainer icon={ICON} text="My Notes" showNotesDialog={true}>
      <NotesRenderer showFilters={showFilters} />
      <Undo />
    </HomeContainer>
  );
};

export default MyNotes;
