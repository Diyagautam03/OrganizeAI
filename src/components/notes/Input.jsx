import { useMemo } from "react";
import { MdOutlineCancel } from "react-icons/md";
import { inputs } from "../../lib/constants";
import { generateRandomColor } from "../../utils/input";

const inputTypes = [
  "heading",
  "title",
  "link",
  "image",
  "color",
  "list",
  "description",
];
const textAreaTypes = ["paragraph"];

function getChildInputs(noteState, parentId) {
  return noteState.filter((e) => e.parentId === parentId);
}

const Input = ({
  type,
  value,
  id,
  onInputChange,
  data: noteState,
  setData,
  inputHandler,
  parentId,
}) => {
  const remove = (id) => {
    const remData = noteState.filter((item) => {
      return item.id !== id;
    });
    setData({
      ...noteState,
      noteState: remData,
    });
  };

  const randomColor = useMemo(() => generateRandomColor(), []);

  return (
    <>
      <div className="flex w-full">
        {inputTypes.includes(type) && (
          <>
            {type === "color" && (
              <div className="flex gap-5 justify-center">
                {randomColor.map((color, index) => {
                  return (
                    <button
                      style={{
                        height: "30px",
                        width: "30px",
                        borderRadius: "50%",
                        backgroundColor: color,
                      }}
                      key={index}
                      type="button"
                      onClick={() =>
                        onInputChange({ target: { id, value: color } })
                      }
                    ></button>
                  );
                })}
                <label
                  htmlFor={id}
                  style={{
                    height: "30px",
                    width: "30px",
                    borderRadius: "50%",
                    backgroundColor: value,
                  }}
                >
                  {!value && "+"}
                </label>
              </div>
            )}
            <div className="flex w-full">
              {type === "list" && !parentId && (
                <button
                  className="px-4 cursor-pointer"
                  type="button"
                  onClick={() => inputHandler(type, id)}
                >
                  +
                </button>
              )}
              {!parentId && (
                <input
                  type={inputs[type].type}
                  placeholder={inputs[type].placeholder}
                  id={id}
                  value={value}
                  className={[
                    "Input",
                    type == "color" && "absolute pointer-events-none opacity-0",
                  ].join(" ")}
                  onChange={onInputChange}
                ></input>
              )}
            </div>
          </>
        )}
        {textAreaTypes.includes(type) && (
          <textarea
            placeholder={inputs[type].placeholder}
            name={inputs[type].name}
            className="Input"
            id={id}
            value={value}
            onChange={onInputChange}
            rows={8}
            cols={50}
          ></textarea>
        )}

        {type !== "heading" && type !== "title" && (
          <button id={id} onClick={() => remove(id)} type="button">
            <MdOutlineCancel />
          </button>
        )}
      </div>

      {type === "list" &&
        !parentId &&
        getChildInputs(noteState, id).map(({ type, id, value }, index) => (
          <div className="flex gap-2 items-center w-full ">
            •
            <input
              type={inputs[type].type}
              placeholder={inputs[type].placeholder}
              id={id}
              value={value}
              className={[
                "ml-2",
                "Input",
                type == "color" && "absolute pointer-events-none opacity-0",
              ].join(" ")}
              onChange={onInputChange}
            ></input>
            <button
              id={id}
              onClick={() => remove(id)}
              type="button"
              className=""
            >
              -
            </button>
          </div>
        ))}
    </>
  );
};

export default Input;
