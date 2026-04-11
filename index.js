import express from "express";
import cors from "cors";
import "./src/config/env.js";
import uploadRoutes from "./src/routes/uploadRoutes.js";
import userQueryRoutes from "./src/routes/userQueryRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/upload", uploadRoutes);
app.use("/api/query", userQueryRoutes);

// Health route
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
