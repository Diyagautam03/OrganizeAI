import { AssistantRuntimeProvider, useLocalRuntime } from "@assistant-ui/react";
import { useContext, useEffect } from "react";
import { MyModelAdapter } from "../../adapters/modelAdapter";
import AuthContext from "../../context/AuthContext";
import { NewNotesToolUI, NotesToolUI } from "./NotesToolUi";
import { NewTasksToolUI, TasksToolUI } from "./TasksToolUi";
import { Thread } from "./thread";

const AiAssistant = () => {
  const runtime = useLocalRuntime(MyModelAdapter);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user?.uid) {
      runtime.thread.composer.setRunConfig({
        custom: {
          userId: user.uid,
        },
      });
    }
  }, [runtime.thread.composer, user]);

  return (
    <>
      <AssistantRuntimeProvider runtime={runtime}>
        <NewNotesToolUI />
        <TasksToolUI />
        <NewTasksToolUI />
        <NotesToolUI />
        <Thread />
      </AssistantRuntimeProvider>
    </>
  );
};
export default AiAssistant;
