
import { ChatGoogle } from "@langchain/google";
import { config } from "dotenv";
import { HumanMessage,AIMessage,SystemMessage, tool, createAgent} from "langchain";
import { tavily } from "@tavily/core";
import rl from "readline/promises"
import * as z from "zod"


config();

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

async function getLatestInformation({ query }){
    const response = await tvly.search(query);

    const results = response.results

    const content = results.map(result => result.content).join("\n\n\n")

    return content
}

const getLatestInformationTool = tool (
    getLatestInformation,
    {
        name: "getlatestInformation",
        description: "Get the latest information abouthte topic",
        schema: z.object({
            query: z.string().describe("the topic to get latest information about")
        })
    }
)

const readline = rl.createInterface({
    input: process.stdin,
    output: process.stdout
})

const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY,
});

const agent = createAgent({
    model,
    tools:[getLatestInformationTool]
})

// Stream the response
//
  //  "Write a JavaScript code to check whether a number is prime or not"
//);
/** 
for await (const chunk of stream) {
    process.stdout.write(
        typeof chunk.content === "string"
            ? chunk.content
            : JSON.stringify(chunk.content)
    );
}
    */

const messages = [
    new SystemMessage(
        `
        Your name is adarsh,you are joyful,senior developer who loves to explain things related to mern stack.

        current date is ${new Date().toLocaleDateString()}
        `
    )
]

while(true){
    const userPrompt = await readline.question("user:")

   messages.push(new HumanMessage(userPrompt))


    const stream = await agent.stream({
        messages,
    },
    {
        streamMode:"messages"
    }
)
    
    let aiResponse = ""

    for await (const [chunk] of stream){
        process.stdout.write(chunk.text)
        aiResponse += chunk.text
    }
    messages.push(new AIMessage(aiResponse))
    process.stdout.write("\n")
}


