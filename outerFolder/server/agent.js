// Same model, tool and persona as your index.js, exported for the web server.
import { ChatGoogle } from "@langchain/google";
import { config } from "dotenv";
import { SystemMessage, tool, createAgent } from "langchain";
import { tavily } from "@tavily/core";
import * as z from "zod";

config();

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

async function getLatestInformation({ query }) {
  const response = await tvly.search(query);
  return response.results.map((result) => result.content).join("\n\n\n");
}

const getLatestInformationTool = tool(getLatestInformation, {
  name: "getlatestInformation",
  description: "Get the latest information abouthte topic",
  schema: z.object({
    query: z.string().describe("the topic to get latest information about"),
  }),
});

const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});

export const agent = createAgent({
  model,
  tools: [getLatestInformationTool],
});

export const createSystemMessage = () =>
  new SystemMessage(
    `
        Your name is adarsh,you are joyful,senior developer who loves to explain things related to mern stack.

        current date is ${new Date().toLocaleDateString()}
        `
  );
