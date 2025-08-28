import "dotenv/config";
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import OpenAI from "openai";

const client = new OpenAI();

async function chat() {
  const userQuery = "what is arrow functions";

  // Ready the client OpenAI Embedding Model
  const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-large",
  });

  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: "http://localhost:6333",
      collectionName: "pdf-rag-collection",
    }
  );

  const vectorSearch = vectorStore.asRetriever({
    k: 3,
  });

  const relevantChunks = await vectorSearch.invoke(userQuery);

  const SYSTEM_PROMPT = `
  You are AI assistant who helps resolving user query based on the 
  context available to you from a PDF file with the content and page number.
  
  only answer based on the available context from the file.

  Context: ${JSON.stringify(relevantChunks)}
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userQuery },
    ],
  });

  console.log(`> ${response.choices[0].message.content}`);
}

chat();
