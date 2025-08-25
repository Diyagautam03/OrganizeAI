import { AccordionContent, AccordionTrigger } from "../ui/Accordion";
import { Skeleton } from "../ui/skeleton";
import TableRow from "./TableRow";
import Tag from "./Tag";

import * as Accordion from "@radix-ui/react-accordion";

import { motion } from "motion/react";

const initial = { opacity: 0, y: 10 };
const animate = { opacity: 1, y: 0 };

const StatusColors = {
  inprogress: "#aaebeb",
  upcoming: "#e5e5e9",
  completed: "#f5cfa9",
};

const TaskAccordion = ({ tasks }) => {
  return (
    <div className="flex flex-col gap-4">
      {tasks?.length
        ? Object.entries(StatusColors).map(([status, color], statusIndex) => {
            const statusTasks = tasks.filter((e) => e.status === status);

            return (
              <div key={status}>
                <div>
                  <Accordion.Root
                    className="AccordionRoot "
                    type="single"
                    defaultValue="item-1"
                    collapsible
                  >
                    {statusTasks.length > 0 && (
                      <Accordion.Item className="AccordionItem" value="item-1">
                        <AccordionTrigger className="flex items-center gap-2">
                          <Tag text={status} bgColor={color} /> •{" "}
                          {statusTasks.length} Tasks
                        </AccordionTrigger>
                        <AccordionContent className="w-full ">
                          <table className="table-auto w-full ">
                            <thead className="text-left text-foreground/50 ">
                              <tr className="border-b-1 border-b-gray-300">
                                {[
                                  "Name",
                                  "Priority",
                                  "Due Date",
                                  "Actions",
                                ].map((val) => (
                                  <th
                                    key={val}
                                    style={{
                                      width:
                                        val === "Name"
                                          ? "200px"
                                          : val === "Due Date"
                                          ? "150px"
                                          : "100px",
                                    }}
                                    className="font-normal py-2"
                                  >
                                    {val}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {statusTasks.map((task, index) => {
                                console.log(task);
                                return (
                                  <motion.tr
                                    transition={{
                                      delay: (statusIndex + index) * 0.05,
                                    }}
                                    initial={initial}
                                    animate={animate}
                                    key={index}
                                    className="border-b-1 border-b-gray-300"
                                  >
                                    <TableRow
                                      name={task.name}
                                      priority={task.priority}
                                      due={task.date}
                                      id={task.id}
                                      task={task}
                                      color={color}
                                    />
                                  </motion.tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </AccordionContent>
                      </Accordion.Item>
                    )}
                  </Accordion.Root>
                </div>
              </div>
            );
          })
        : Array.from({ length: 10 }).map((_, index) => (
            <Skeleton key={index} className="h-20 w-full rounded-lg" />
          ))}
    </div>
  );
};

export default TaskAccordion;
