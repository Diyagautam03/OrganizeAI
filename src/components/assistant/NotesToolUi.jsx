import { makeAssistantToolUI } from "@assistant-ui/react";
import NotesAccordion from "../notes/NotesAccordion";

export const NewNotesToolUI = makeAssistantToolUI({
  toolName: "create_notes",
  render: ({ result }) => {
    return (
      <>
        <NotesAccordion note={result} />
      </>
    );
  },
});

export const NotesToolUI = makeAssistantToolUI({
  toolName: "get_all_notes",
  render: ({ result }) => {
    return (
      <div className="space-y-2">
        {result.map((note) => {
          return <NotesAccordion note={note} />;
        })}
      </div>
    );
  },
});
