import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const history = await prisma.history.findMany({
      where: { userId },
      include: { quiz: true }
    });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
