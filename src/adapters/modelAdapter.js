import { GoogleGenAI } from "@google/genai";
import { createNote, fetchNotes } from "../api/notesApi";
import { createTask, fetchTasks } from "../api/tasksApi";
import {
  createNoteFunction,
  createTaskFunction,
  showNotesFunction,
  showTasksFunction,
} from "../config/functions";

// const apiKey = localStorage.getItem("geminiApiKey")

// const ai = apiKey !== null && new GoogleGenAI({
//   apiKey
// });

function searlizeObj(result) {
  if (!Array.isArray(result)) {
    const obj = result;

    const enteries = Object.entries(obj).map(([key, value]) => {
      return [key, typeof value === "string" ? value : JSON.stringify(value)];
    });
    console.log(enteries);
    return Object.fromEntries(enteries);
  }
  return result.map((obj) => {
    const enteries = Object.entries(obj).map(([key, value]) => {
      return [key, typeof value === "string" ? value : JSON.stringify(value)];
    });
    console.log(enteries);
    return Object.fromEntries(enteries);
  });
}

/**
 * @type {import("@assistant-ui/react").ChatModelAdapter}
 */
export const MyModelAdapter = {
  async *run({ messages, runConfig }) {


    const userId = runConfig.custom?.userId;
    const apiKey = localStorage.getItem("geminiApiKey");
    if (!apiKey) {
      throw new Error("⚠️ Gemini API Key missing. Please add it in settings.");
    }

    const ai = new GoogleGenAI({ apiKey });

    console.log(messages);
    // messages.map(message => message.)
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: messages.slice(0, messages.length - 1).map((message) => ({
        role: message.role === "user" ? "user" : "model", // "user" || "model"
        parts: [
          message.content[0].type === "tool-call"
            ? {
              functionResponse: {
                id: message.content[0].toolCallId,
                name: message.content[0].toolName,
                response: {
                  result: searlizeObj(message.content[0].result),
                },
              },
            }
            : {
              text: message.content[0].text,
            },
        ],
      })),
      config: {
        systemInstruction: `You are an AI assistant with access to tools. Your behavior should follow these rules:

        1. Always try to respond directly to the user’s question in natural language if you can answer without tools.
           - Provide clear, helpful, and accurate text-based answers.
           - Do not refuse unless the request is disallowed by policy.

        2. If the question requires information or action that is better handled by a tool (e.g., web search, database lookup, code execution, image generation), then call the appropriate tool.

        3. If both are possible, you may provide a short direct answer first and then optionally use the tool to enhance or verify the response.

        4. Never respond with "I cannot answer outside of my tools." Instead, always attempt a natural response, or explain why you cannot fulfill the request (only if it is against policy).

        The goal is to act like a knowledgeable assistant that uses tools when necessary but otherwise answers normally.
        YOU MUST ALWAYS ACKNOWLEDGE THE USER'S REQUEST FIRST AND THEN DECIDE TO USE TOOLS IF NEEDED. (e.g if the user asks get all notes you should say sure i will get all notes for you and then call the function)
        MUST REPLY WITH HELPFUL AND MEANINGFULL QUESTIONS FOR USER AFTER USING A TOOL.
        `,
        temperature: 0,
        tools: [
          {
            functionDeclarations: [
              showNotesFunction,
              showTasksFunction,
              createTaskFunction,
              createNoteFunction,
            ],
          },
        ],
      },
    });

    const userMessage = messages[messages.length - 1].content[0].text;
    const stream1 = await chat.sendMessageStream({
      message:
        "if you can answer without using tools, then please answer them else use tools " +
        userMessage,
    });

    const streamResult = [];
    let currentTextIndex = 0;
    // let text = "";
    // const toolCalls = [];

    for await (const chunk of stream1) {
      console.log(chunk);
      if (chunk.text) {
        if (!streamResult[currentTextIndex]) {
          streamResult[currentTextIndex] = "";
        }
        streamResult[currentTextIndex] += chunk.text;
      }

      if (chunk.functionCalls && chunk.functionCalls.length > 0) {
        currentTextIndex++;
        for (const functionCall of chunk.functionCalls) {
          const obj = {
            id: functionCall.id,
            type: "function",
            function: {
              name: functionCall.name ?? "",
              arguments: functionCall.args ?? {},
              result: null,
            },
          };

          if (!streamResult[currentTextIndex]) {
            streamResult[currentTextIndex] = [];
          }

          streamResult[currentTextIndex].push(obj);

          if (functionCall.name === "get_all_notes") {
            const notes = await fetchNotes(userId);
            obj.function.result = notes;
          }
          if (functionCall.name === "get_tasks") {
            const tasks = await fetchTasks(
              userId,
              functionCall.args.status,
              functionCall.args.priority,
              functionCall.args.all
            );
            obj.function.result = tasks;
          }
          if (functionCall.name === "create_tasks") {
            const task = await createTask(
              userId,
              functionCall.args.name,
              functionCall.args.status,
              functionCall.args.priority,
              functionCall.args.deadline
            );
            obj.function.result = task;
          }
          if (functionCall.name === "create_notes") {
            const note = await createNote(userId, functionCall.args.data);
            obj.function.result = note;
          }

          currentTextIndex++;

          yield {
            content: streamResult.flatMap((content) => {
              if (typeof content === "string") {
                return { type: "text", text: content };
              } else {
                return content.map((c) => ({
                  type: "tool-call",
                  toolCallId: c.id,
                  toolName: c.function.name,
                  args: c.function.arguments,
                  result: c.function.result,
                }));
              }
            }),
          };

          if (obj.function.result) {
            const stream = await chat.sendMessageStream({
              message:
                "After the user prompted this message:" +
                userMessage +
                "This function was invoked" +
                functionCall.name +
                ", " +
                "This is the result " +
                JSON.stringify(obj.function.result) +
                ". " +
                "Now please ask the user if they need anything else. or write a small follow up message",
            });

            for await (const chunk of stream) {
              console.log(chunk.text);
              if (chunk.text) {
                if (!streamResult[currentTextIndex]) {
                  streamResult[currentTextIndex] = "";
                }
                streamResult[currentTextIndex] += chunk.text;
              }

              yield {
                content: streamResult.flatMap((content) => {
                  if (typeof content === "string") {
                    return { type: "text", text: content };
                  } else {
                    return content.map((c) => ({
                      type: "tool-call",
                      toolCallId: c.id,
                      toolName: c.function.name,
                      args: c.function.arguments,
                      result: c.function.result,
                    }));
                  }
                }),
              };
            }
          }
        }
      } else {
        console.log("No function call found in the response.");
        console.log(chunk.text);
      }

      yield {
        content: streamResult.flatMap(
          (content) => {
            if (typeof content === "string") {
              return { type: "text", text: content };
            } else {
              return content.map((c) => ({
                type: "tool-call",
                toolCallId: c.id,
                toolName: c.function.name,
                args: c.function.arguments,
                result: c.function.result,
              }));
            }
          }
          //   // ...(text ? [{ type: "text", text }] : []),
          //   ...toolCalls.map((tc) => ({
          //     type: "tool-call",
          //     toolCallId: tc.id,
          //     toolName: tc.function.name,
          //     args: tc.function.arguments,
          //     result: tc.function.result,
          //   })),
          // ],
        ),
      };
    }

    console.log("ended", streamResult);

  },
};
