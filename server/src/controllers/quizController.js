import { PrismaClient } from "@prisma/client";
import { extractTextFromPDF } from "../utils/pdfParser.js";
import { generateQuestionsWithGemini } from "../utils/gemini.js";

const prisma = new PrismaClient();

export const generateQuizQuestions = async (req, res) => {
  try {
    const { quizId, questionType, difficulty, numQuestions } = req.body;

    const quiz = await prisma.quiz.findUnique({ where: { id: Number(quizId) } });
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });

    // Extract text from uploaded PDF
    const text = await extractTextFromPDF(quiz.documentPath);

    // Generate questions with Gemini AI
    const questions = await generateQuestionsWithGemini(text, questionType, difficulty, numQuestions);

    // Save questions in Prisma
    await prisma.question.createMany({
      data: questions.map(q => ({
        quizId: quiz.id,
        question: q.question,
        options: JSON.stringify(q.options || []),
        answer: q.answer,
      })),
    });

    // Update numQuestions in quiz
    await prisma.quiz.update({
      where: { id: quiz.id },
      data: { numQuestions: questions.length },
    });

    res.json({ success: true, questions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
