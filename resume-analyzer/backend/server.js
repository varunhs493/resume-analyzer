import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

import { processResume, searchResume } from "./services/endeeService.js";

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

/* =========================
   ✅ Upload Resume API
========================= */
app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    console.log("Upload API called");

    const filePath = req.file.path;

    // Read as plain text
    const text = fs.readFileSync(filePath, "utf-8");

    console.log("Text length:", text.length);

    if (!text || text.length < 20) {
      throw new Error("Invalid or empty file");
    }

    await processResume(text);

    res.json({ message: "Resume processed successfully" });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ✅ Search API
========================= */
app.post("/search", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const results = await searchResume(query);

    res.json(results);

  } catch (err) {
    console.error("SEARCH ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ✅ Server Start
========================= */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});