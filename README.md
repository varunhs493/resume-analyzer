# 🚀 AI Resume Analyzer (Vector Search with Endee)

## 📌 Overview
AI Resume Analyzer is a full-stack application that allows users to upload resumes and perform semantic search using vector embeddings.

The system converts resumes into vector representations and stores them in a vector database. When a user searches for a role (e.g., "Java Developer"), the system retrieves the most relevant resumes based on similarity.

---
## 🎯 Project Type
RAG-based Resume Analyzer using Vector Search

## 🎯 Features
- 📄 Upload resumes (TXT/PDF supported)
- 🔍 Semantic search using embeddings
- 📊 Match score calculation
- ⚡ Fast retrieval using vector similarity
- 💎 Modern UI built with React + Material UI

---
## 📸 Screenshots

### 🔹 Main UI
![Main UI](./resume-analyzer/screenshots/home.png)

### 🔹 Upload Resume
![Upload](./resume-analyzer/screenshots/upload.png)

### 🔹 Search Query
![Search](./resume-analyzer/screenshots/search.png)



## 🧠 Tech Stack
### Frontend
- React (Vite)
- Material UI

### Backend
- Node.js
- Express.js

### AI / Vector DB
- Endee Vector Database
- Custom embedding logic (fallback)
- Vector similarity search

---

## ⚙️ How It Works

### 1. Resume Upload
- User uploads a resume
- Text is extracted (PDF/TXT)

### 2. Embedding Generation
- Resume text → converted into numerical vector (embedding)

### 3. Storage in Vector DB
- Embedding + metadata stored in vector database

### 4. Search Query
- User enters search query (e.g., "Java Developer")
- Query is converted into embedding

### 5. Similarity Search
- Query embedding is compared with stored vectors
- Top matches are returned with similarity scores.


## 🔗 Endee Usage

This project uses the Endee Vector Database for storing and retrieving embeddings.

Official Repo: https://github.com/endee-io/endee

## 🚀 Setup Instructions

### Backend
cd backend
npm install
node server.js

### Frontend
cd frontend
npm install
npm run dev