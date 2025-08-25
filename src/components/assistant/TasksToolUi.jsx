import { makeAssistantToolUI } from "@assistant-ui/react";
import TaskAccordion from "../tasks/TaskAccordion";

export const TasksToolUI = makeAssistantToolUI({
  toolName: "get_tasks",
  render: ({ result }) => {
    return <TaskAccordion tasks={result} />;
  },
});

export const NewTasksToolUI = makeAssistantToolUI({
  toolName: "create_tasks",
  render: ({ result }) => {
    return (
      <>
        <h1>New task craeted:</h1>
        <TaskAccordion tasks={result} />
      </>
    );
  },
});
