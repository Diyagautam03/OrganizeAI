import { Type } from "@google/genai";

export const showNotesFunction = {
  name: "get_all_notes",
  description: "Gets all the notes create by user.",
};

/** @type {import("@google/genai").FunctionDeclaration} */
export const createNoteFunction = {
  name: "create_notes",
  description: "Creates a new note from user-specified inputs.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      data: {
        type: Type.ARRAY,
        description: "List of note elements to create.",
        items: {
          type: Type.OBJECT,
          properties: {
            id: {
              type: Type.STRING,
              description:
                "A unique identifier for this element. Must not duplicate any other id.",
            },
            parentId: {
              type: Type.STRING,
              nullable: true,
              description: `
The id of the parent element this item belongs to.
Rules:
1. Only elements of type "list" can use a parentId.
2. The referenced parent must also be of type "list".
3. Non-list elements must have parentId = null.
4. Parents of type "heading" cannot have children of type "list".
If null, the element is standalone (no parent).`,
            },
            value: {
              type: Type.STRING,
              description: "The actual content or value of this element.",
            },
            type: {
              type: Type.STRING,
              enum: [
                "heading",
                "title",
                "paragraph",
                "description",
                "color",
                "image",
                "link",
                "list",
              ],
              description: `
Defines the type and role of this element:
- **heading**: Exactly one required per note.
- **color**: Exactly one required per note (represents note theme/color) NOTE: IT CAN ONLY HAVE HEX VALUES.
- **list**: Represents bullet points. Parent-child relationships must be consistent (both parent and children must be type "list") the first list element is considered parent element and the heading of children list.
- **title, description, paragraph, link, image**: Optional and can appear multiple times, the paragraph also supports markdown  .

General rules:
1. Each note must include exactly one "heading" and one "color".
2. The order of elements in the array defines their order in the note.`,
            },
          },
          required: ["id", "value", "type"],
        },
      },
    },
    required: ["data"],
  },
};

// /** @type {import("@google/genai").FunctionDeclaration} */
// export const createNoteFunction = {
//   name: "create_notes",
//   description: "Creates a new note from user-specified inputs.",
//   parameters: {
//     type: Type.OBJECT,
//     properties: {
//       data: {
//         type: Type.ARRAY,
//         description: "List of note elements to create.",
//         items: {
//           type: Type.OBJECT,
//           properties: {
//             id: {
//               type: Type.STRING,
//               description:
//                 "A unique identifier for this element. Must not duplicate any other id.",
//             },
//             parentId: {
//               type: Type.STRING,
//               description:
//                 "The id of the parent element this item belongs to. If null or omitted, the element is standalone (no parent). Only elements of type 'list' can have a parentId, and the parent must also be type 'list'.",
//             },
//             value: {
//               type: Type.STRING,
//               description: "The actual content or value of this element.",
//             },
//             type: {
//               type: Type.STRING,
//               enum: [
//                 "heading",
//                 "title",
//                 "paragraph",
//                 "description",
//                 "color",
//                 "image",
//                 "link",
//                 "list",
//               ],
//               description:
//                 "Defines the type of this element. Each note must include exactly one 'heading' and one 'color'. The order of elements in the array defines their order in the note.",
//             },
//           },
//           required: ["id", "value", "type"],
//         },
//       },
//     },
//     required: ["data"],
//   },
// };

export const createTaskFunction = {
  name: "create_tasks",
  description: "creates a new task specified by user ",
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description:
          "the name of task, automatically decide the name of task if not provided by the user",
      },
      priority: {
        type: Type.STRING,
        enum: ["high", "low"],
        description: "priority of task",
      },
      status: {
        type: Type.STRING,
        enum: ["inprogress", "upcoming", "completed"],
        description: "status of the task",
      },
      deadline: {
        type: Type.STRING,
        description:
          "deadline of task, the value should be in this format MM-DD-YYYY, if the value is not in this format convert it to this format MM-DD-YYYY",
      },
    },
    required: ["name", "status", "priority", "deadline"],
  },
};

export const showTasksFunction = {
  name: "get_tasks",
  description:
    "gets the tasks created by user, this can be used to either get all the notes or based on priority or status",
  parameters: {
    type: Type.OBJECT,
    properties: {
      all: {
        type: Type.BOOLEAN,
        description:
          "if priority and status is not provied this will be true else false",
      },
      priority: {
        type: Type.STRING,
        enum: ["high", "low"],
        description: "priority of task `high` or `low`",
      },
      status: {
        type: Type.STRING,
        enum: ["progress", "upcoming", "comleted"],
        description:
          "status of the task, which can be `inprogress`, `upcoming` or `completed`.",
      },
    },
    required: ["all"],
  },
};
