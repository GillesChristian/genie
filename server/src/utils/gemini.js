import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in environment");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateQuestionsWithGemini = async (documentText, questionType, difficulty, numQuestions) => {

  // Build a strong prompt for the AI
  const prompt = `
Generate exactly ${numQuestions} ${questionType} questions at ${difficulty} difficulty using ONLY the text below.

Document content:
"""
${documentText}
"""

Return ONLY JSON in this exact format:

{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "answer": "string"
    }
  ]
}
`;

  // Call Gemini
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  const text = response.text || "";

  // Parse AI output safely
  try {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    const json = JSON.parse(text.slice(start, end + 1));
    return json.questions || [];
  } catch (parseError) {
    console.error("Failed to parse Gemini response:", parseError);
    return [];
  }
};
