import { PrismaClient } from "@prisma/client";
import { generateQuestionsWithGemini } from "../utils/gemini.js";
import { generateQuestionsWithOpenAI } from "../utils/openai.js";

const prisma = new PrismaClient();

export const generateQuizQuestions = async (req, res) => {
  try {
    const { quizId, questionType, difficulty, numQuestions, aiProvider = "openai" } = req.body;

    const quiz = await prisma.quiz.findUnique({ where: { id: Number(quizId) } });
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });

    if (!quiz.extractedText) {
      return res.status(400).json({ error: "No text extracted from document" });
    }

    // Generate questions with selected AI provider
    let questions;
    if (aiProvider === "openai") {
      questions = await generateQuestionsWithOpenAI(
        quiz.extractedText,
        questionType,
        difficulty,
        numQuestions
      );
      console.log("OpenAI generated questions:", questions);
    } else {
      questions = await generateQuestionsWithGemini(
        quiz.extractedText,
        questionType,
        difficulty,
        numQuestions
      );
    }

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
