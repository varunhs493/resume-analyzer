// Simple in-memory storage
let resumes = [];

// Store Resume
export const processResume = async (text) => {
  resumes.push({ text });
};

// Search Resume
export const searchResume = async (query) => {
  if (!query) return [];

  const results = resumes.map((r, i) => {
    const match = r.text.toLowerCase().includes(query.toLowerCase());

    return {
      text: r.text,
      score: match ? 90 : 50
    };
  });

  return results;
};