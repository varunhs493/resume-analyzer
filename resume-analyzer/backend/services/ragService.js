import { getEmbedding } from "./embedding.js";
import { searchVectors } from "./mockVectorDB.js";
import axios from "axios";

const OPENAI_API_KEY = "YOUR_KEY";

export const askAI = async (query) => {
  const embedding = await getEmbedding(query);

  const results = searchVectors(embedding);

  const context = results.map(r => r.metadata.text).join("\n");

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an AI recruiter."
        },
        {
          role: "user",
          content: `Context:\n${context}\n\nQuestion: ${query}`
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`
      }
    }
  );

  return {
    answer: response.data.choices[0].message.content,
    results
  };
};