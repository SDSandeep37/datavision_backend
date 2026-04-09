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

app.use("/api/upload", uploadRoutes);
app.use("/api/query", userQueryRoutes);
// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});
// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
