import "dotenv/config";
import { generateQuestionsWithGemini } from "./src/utils/gemini.js";

const testText = `
Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves.
`;

async function test() {
  try {
    console.log("Testing Gemini API...\n");
    
    const questions = await generateQuestionsWithGemini(
      testText,
      "mcq",
      "easy",
      3
    );
    
    console.log("Generated Questions:\n");
    console.log(JSON.stringify(questions, null, 2));
    
    console.log("\n✅ Gemini API is working correctly!");
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error(error);
  }
}

test();
