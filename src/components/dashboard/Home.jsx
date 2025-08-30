import { useContext, useState } from "react";
import { MdOutlineAssistant } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { cn } from "../../lib/utils";
import MyNotes from "../notes";
import NotesDialogBox from "../notes/NotesDialogBox";
import MyTask from "../tasks";
import AddTaskDialogBox from "../tasks/AddTaskDialogBox";


import { motion } from "motion/react";


const initial = { opacity: 0, y: 10 };
const animate = { opacity: 1, y: 0 };

const Home = () => {
  const { user } = useContext(AuthContext);


  const navigate = useNavigate();


  return (
    <>
      <div className="flex flex-col justify-center gap-3 w-full min-h-screen">
        <div className="p-2 mt-5">
          <motion.h4
            transition={{ delay: 0 }}
            initial={initial}
            animate={animate}
            className="text-3xl font-semibold text-black/70 mb-2"
          >{`Hello, ${user.displayName}`}</motion.h4>
          <div className="flex items-start gap-5 flex-col lg:flex-row">
            <motion.h1
              transition={{ delay: 0.1 }}
              initial={initial}
              animate={animate}
              className="gradient-text text-4xl font-medium"
            >
              How can I help you today?
            </motion.h1>
            <div className="flex flex-wrap gap-5">
              <motion.button
                transition={{ delay: 0.2 }}
                initial={initial}
                animate={animate}
                className="bg-gradient-to-bl to-indigo-100 from-indigo-300 via-indigo-400 font-semibold p-2 rounded-3xl px-6 flex items-center justify-center gap-2 cursor-pointer text-white bg-size-[200%]"
                onClick={() => {
                  navigate("/assistant");
                }}
              >
                <MdOutlineAssistant />
                Ask Ai
              </motion.button>
              <AddTaskDialogBox>
                <motion.button
                  transition={{ delay: 0.3 }}
                  initial={initial}
                  animate={animate}
                  className="relative p-2 rounded-3xl px-6 flex items-center justify-center gap-2 cursor-pointer text-black/80 font-medium"
                >
                  <ShineBorderButton />
                  Add Task
                </motion.button>
              </AddTaskDialogBox>
              <NotesDialogBox>
                <motion.button
                  transition={{ delay: 0.4 }}
                  initial={initial}
                  animate={animate}
                  className="p-2 rounded-3xl px-6 flex items-center justify-center gap-2 cursor-pointer text-black/80 font-medium relative"
                >
                  <ShineBorderButton />
                  Add Note
                </motion.button>
              </NotesDialogBox>
            </div>
          </div>
        </div>

        <div className="border-l-1 border-t-1 rounded-tl-xl grid xl:grid-cols-2 gap-3 bg-secondary/70 p-4 items-start overflow-auto flex-1">
          <MyTask />
          <MyNotes showFilters={false} />
        </div>

      </div>
    </>
  );
};

export function ShineBorderButton({
  borderWidth = 2,
  duration = 0.2,
  shineColor = ["var(--color-emerald-300)", "var(--color-indigo-400)"],
  className,
  style,
  ...props
}) {
  return (
    <div
      style={{
        "--border-width": `${borderWidth}px`,
        "--duration": `${duration}s`,
        backgroundImage: `radial-gradient(${Array.isArray(shineColor) ? shineColor.join(",") : shineColor
          })`,
        backgroundSize: "200% 200%",
        mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
        WebkitMask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        padding: "var(--border-width)",
        ...style,
      }}
      className={cn(
        "pointer-events-none absolute inset-0 size-full rounded-[inherit] will-change-[background-position] motion-safe:animate-shine",
        className
      )}
      {...props}
    />
  );
}

export default Home;
