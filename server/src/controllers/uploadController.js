import { PrismaClient } from "@prisma/client";
import { extractPdfText } from "../services/pdfService.js";

const prisma = new PrismaClient();
export const createQuiz = async (req, res) => {
  try {
    const file = req.file;
    const { userId } = req.body;

    if (!file) return res.status(400).json({ error: "No file uploaded" });
    if (!userId) return res.status(400).json({ error: "User ID missing" });

    // Extract text from the uploaded PDF
    const extractedText = await extractPdfText(file.path);
    console.log("Extracted text from PDF:", extractedText.substring(0, 200) + "...");

    const quiz = await prisma.quiz.create({
      data: {
        documentPath: file.path,
        title: file.originalname,
        extractedText: extractedText,
        questionType: "multiple-choice",
        difficulty: "medium",
        numQuestions: 0, // will update later after AI
        timerEnabled: false,
        // connect the quiz to an existing user by id
        user: { connect: { id: Number(userId) } },
      },
    });

    res.json({
      success: true,
      quiz,
      filePath: file.path,
      extractedTextLength: extractedText.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
