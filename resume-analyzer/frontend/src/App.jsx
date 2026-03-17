import { useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  Box,
  Stack
} from "@mui/material";

function App() {
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Upload Resume
  const uploadResume = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resume", file);

      await axios.post("http://localhost:5000/upload", formData);
      alert("✅ Resume Uploaded!");
    } catch (err) {
      alert("❌ Upload failed");
    }
  };

  // Search
  const search = async () => {
    if (!query.trim()) {
      alert("Enter search query");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/search", { query });
      setResults(res.data);
    } catch (err) {
      alert("❌ Search failed");
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      {/* 🔥 TITLE */}
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{
          fontWeight: 600,
          background: "linear-gradient(90deg, #3b82f6, #9333ea)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        🚀 AI Resume Analyzer
      </Typography>

      {/* 📂 UPLOAD SECTION */}
      <Card
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          background: "rgba(30,41,59,0.7)",
          backdropFilter: "blur(10px)"
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <Button
            variant="contained"
            onClick={uploadResume}
            sx={{
              background: "linear-gradient(135deg, #3b82f6, #2563eb)",
              borderRadius: 2
            }}
          >
            Upload
          </Button>
        </Stack>
      </Card>

      {/* 🔍 SEARCH SECTION */}
      <Stack direction="row" spacing={2} mb={4}>
        <TextField
  fullWidth
  label="Search (e.g. Java Developer)"
  variant="outlined"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  sx={{
    input: {
      color: "#ffffff" // 🔥 typed text white
    },
    label: {
      color: "#94a3b8" // placeholder label
    },
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "#3b82f6"
      },
      "&:hover fieldset": {
        borderColor: "#60a5fa"
      },
      "&.Mui-focused fieldset": {
        borderColor: "#3b82f6"
      }
    }
  }}
/>

        <Button
          variant="contained"
          onClick={search}
          sx={{
            px: 4,
            background: "linear-gradient(135deg, #9333ea, #3b82f6)"
          }}
        >
          Search
        </Button>
      </Stack>

      {/* 📊 RESULTS */}
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 500 }}>
        Top Matches
      </Typography>

      {results.length === 0 ? (
        <Typography color="gray">No results yet</Typography>
      ) : (
        results.map((r, i) => (
          <Card
            key={i}
            sx={{
              mb: 3,
              borderRadius: 3,
              background: "rgba(30,41,59,0.8)",
              backdropFilter: "blur(10px)",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 8px 25px rgba(0,0,0,0.5)"
              }
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: "#3b82f6"
                }}
              >
                Match Score: {r.score}%
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  mt: 2,
                  whiteSpace: "pre-wrap",
                  color: "#e2e8f0"
                }}
              >
                {r.text.slice(0, 300)}...
              </Typography>
            </CardContent>
          </Card>
        ))
      )}
    </Container>
  );
}

export default App;