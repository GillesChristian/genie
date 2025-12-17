import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import pdfRoute from "./routes/pdfRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";


dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/ai", aiRoutes);


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/history", historyRoutes);
app.use("/api", pdfRoute);

// Error handler
app.use(errorHandler);

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend server is working" });
});

// Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;
