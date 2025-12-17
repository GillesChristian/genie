import express from "express";
import { generateQuizQuestions } from "../controllers/quizController.js";

const router = express.Router();

// POST /api/quiz/generate
router.post("/generate", generateQuizQuestions);

export default router;
