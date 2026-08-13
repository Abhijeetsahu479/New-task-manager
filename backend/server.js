import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

// =======================
// Security
// =======================

app.use(helmet());

// =======================
// CORS
// =======================

 app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://new-task-manager-8.onrender.com",
    ],
    credentials: true,
  })
);

// =======================
// Body Parser
// =======================

app.use(express.json({ limit: "10kb" }));

// =======================
// Routes
// =======================

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// =======================
// Health Check
// =======================

app.get("/", (req, res) => {
  res.status(200).send("Task Manager API is Running 🚀");
});

// =======================
// 404 Handler
// =======================

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// =======================
// Global Error Handler
// =======================

app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);

  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// =======================
// Start Server
// =======================

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();