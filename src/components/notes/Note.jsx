import "highlight.js/styles/github.css";

import { Fragment } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";

import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";

const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), "mark"],
};

export const SearchHighlightRenderer = (searchValue, value, returnString) => {
  return returnString
    ? value
        .split(String(searchValue).toLowerCase())
        .map(
          (value, index, arr) =>
            value +
            (index !== arr.length - 1 && searchValue
              ? "<mark>" + searchValue + "</mark>"
              : "")
        )
        .join("")
    : value
        .split(String(searchValue).toLowerCase())
        .map((value, index, arr) => (
          <Fragment key={index}>
            {value}
            {index !== arr.length - 1 && searchValue && (
              <span
                style={{
                  background: "yellow",
                }}
              >
                {searchValue}
              </span>
            )}
          </Fragment>
        ));
};

function Note({ note: noteValues, searchValue }) {
  const getChildList = (noteValues, parentId) =>
    noteValues.filter((item) => item.parentId === parentId);

  return noteValues.map((item) => {
    return (
      item.value &&
      ["title", "description", "paragraph", "link", "image", "list"].includes(
        item.type
      ) &&
      !item.parentId && (
        <div key={item.id} className="p-2 max-w-full overflow-hidden">
          {item.type === "title" && (
            <p className="text-xl">
              {SearchHighlightRenderer(searchValue, item.value)}
            </p>
          )}
          {item.type === "paragraph" && (
            <ReactMarkdown
              components={{}}
              rehypePlugins={[
                rehypeRaw,
                [rehypeSanitize, schema],
                rehypeHighlight,
              ]}
            >
              {SearchHighlightRenderer(searchValue, item.value, true)}
            </ReactMarkdown>
          )}
          {item.type === "description" && (
            <p>{SearchHighlightRenderer(searchValue, item.value)}</p>
          )}
          {item.type === "link" && (
            <a href={item.value} className="max-w-full break-words">
              {SearchHighlightRenderer(searchValue, item.value)}
            </a>
          )}
          {item.type === "image" && (
            <img style={{ width: "200px" }} src={item.value} />
          )}
          {item.type === "list" && !item.parentId && (
            <h1 className="font-semibold">{item.value}</h1>
          )}
          {item.type === "list" &&
            !item.parentId &&
            getChildList(noteValues, item.id).map((ele) => {
              return (
                <ul key={ele.id} className="list-disc ml-5">
                  <li>{ele.value}</li>
                </ul>
              );
            })}
        </div>
      )
    );
  });
}

export default Note;
