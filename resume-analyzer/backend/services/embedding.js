import { pipeline } from "@xenova/transformers";

let extractor;

// Load model once
const loadModel = async () => {
  if (!extractor) {
    extractor = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );
  }
};

export const getEmbedding = async (text) => {
  await loadModel();

  const output = await extractor(text);

  // Convert to 1D array
  return output[0][0];
};