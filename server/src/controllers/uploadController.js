import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createQuiz = async (req, res) => {
  try {
    const file = req.file;
    const { userId } = req.body;
    console.log("Uploaded file:", req.body.extractedText);

    if (!file) return res.status(400).json({ error: "No file uploaded" });
    if (!userId) return res.status(400).json({ error: "User ID missing" });

    const quiz = await prisma.quiz.create({
      data: {
        documentPath: file.path,
        title: file.originalname,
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
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
