require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

/* Route Imports */
const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");
const roadmapRoutes = require("./routes/roadmapRoutes");
const marketRoutes = require("./routes/marketRoutes");
const recommendRoutes = require("./routes/recommendRoutes");

const app = express();

/* Connect MongoDB */
const databaseReady = connectDB();

/* Middleware */
app.use(cors());
app.use(express.json());

/* API Routes */
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/recommend", recommendRoutes);

/* Health Check */
app.get("/", (req, res) => {
  res.send("MentorMind AI Backend Running 🚀");
});

app.get("/api/health", async (req, res) => {
  const isDatabaseConnected = await databaseReady;
  res.status(isDatabaseConnected ? 200 : 503).json({
    status: isDatabaseConnected ? "ready" : "database_unavailable",
  });
});

/* Start Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});