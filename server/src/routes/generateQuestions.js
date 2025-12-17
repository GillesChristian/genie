import express from "express";
import { extractPdfText } from "../services/pdfService.js";
import { buildPrompt } from "../utils/promptBuilder.js";
import { generateWithGemini } from "../services/geminiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      fileId,
      questionType,
      difficulty,
      numQuestions,
      mode,
    } = req.body;

    const filePath = `uploads/${fileId}.pdf`;

    const documentText = await extractPdfText(filePath);

    const prompt = buildPrompt({
      documentText,
      questionType,
      difficulty,
      numQuestions,
    });

    const aiText = await generateWithGemini(prompt);

    const jsonStart = aiText.indexOf("{");
    const jsonEnd = aiText.lastIndexOf("}");

    const parsed = JSON.parse(aiText.slice(jsonStart, jsonEnd + 1));

    res.json({
      mode,
      questions: parsed.questions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate questions" });
  }
});

export default router;
