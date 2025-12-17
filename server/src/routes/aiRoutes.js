import express from "express";
import { extractPdfText } from "../services/pdfService.js";
import { buildPrompt } from "../utils/promptBuilder.js";
import { generateWithGemini } from "../services/geminiService.js";

const router = express.Router();

router.post("/generate-questions", async (req, res, next) => {
  try {
    const {
      fileName,        // example: "biology_notes.pdf"
      questionType,    // mcq | open
      difficulty,      // easy | intermediate | difficult
      numQuestions,
      mode,            // quiz | questions
    } = req.body;

    if (!fileName) {
      return res.status(400).json({ error: "File name is required" });
    }

    if (
  !parsed.questions ||
  !Array.isArray(parsed.questions) ||
  parsed.questions.length !== numQuestions
) {
  throw new Error("Invalid AI response format");
}


    const filePath = `uploads/${fileName}`;

    const documentText = await extractPdfText(filePath);

    const prompt = buildPrompt({
      documentText,
      questionType,
      difficulty,
      numQuestions,
    });

    const aiText = await generateWithGemini(prompt);

    // Gemini returns text, so we safely extract JSON
    const parsed = safeJsonParse(aiText);

    res.json({
      mode,
      questions: parsed.questions,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
