let vectors = [];

// 🔹 Normalize text (prevents duplicate issues)
const normalizeText = (text) => {
  return text.replace(/\s+/g, " ").trim().toLowerCase();
};

// 🔹 Store vector (with strong duplicate check)
export const storeVector = (embedding, metadata) => {
  if (!embedding || !metadata?.text) {
    console.log("Invalid data, skipping storage");
    return;
  }

  const newText = normalizeText(metadata.text);

  const exists = vectors.some(
    (v) => normalizeText(v.metadata.text) === newText
  );

  if (exists) {
    console.log("Duplicate resume skipped");
    return;
  }

  vectors.push({ embedding, metadata });
  console.log("Vector stored. Total:", vectors.length);
};

// 🔹 Cosine similarity
const cosineSimilarity = (a, b) => {
  if (!a || !b || a.length !== b.length) return 0;

  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));

  if (magA === 0 || magB === 0) return 0;

  return dot / (magA * magB);
};

// 🔹 Search vectors
export const searchVectors = (queryEmbedding, topK = 5) => {
  if (!queryEmbedding) {
    throw new Error("Query embedding missing");
  }

  if (vectors.length === 0) {
    console.log("No vectors stored yet");
    return [];
  }

  const results = vectors.map((item) => ({
    metadata: item.metadata,
    score: cosineSimilarity(queryEmbedding, item.embedding),
  }));

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
};

// 🔹 Optional: clear DB (useful for testing)
export const clearVectors = () => {
  vectors = [];
  console.log("Vector DB cleared");
};