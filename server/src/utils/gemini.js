import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in environment");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateQuestionsWithGemini = async (documentText, questionType, difficulty, numQuestions) => {
  try {
    // Limit document text to prevent token overflow (roughly 30000 characters)
    const truncatedText = documentText.substring(0, 30000);

    // Build a strong prompt for the AI
    const prompt = `
You are an expert question generator. Generate exactly ${numQuestions} ${questionType === "mcq" ? "multiple-choice" : "open-ended"} questions at ${difficulty} difficulty level using ONLY the text content provided below.

Document content:
"""
${truncatedText}
"""

IMPORTANT INSTRUCTIONS:
- Generate exactly ${numQuestions} questions
- Questions must be based on the document content above
- For multiple-choice questions: provide 4 options (A, B, C, D) and indicate the correct answer
- For open-ended questions: provide the expected answer
- Return ONLY valid JSON, no additional text or explanation

JSON Format:
{
  "questions": [
    {
      "question": "The question text here",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "The correct option text or answer"
    }
  ]
}

For open-ended questions, set "options" to an empty array [].
`;

    // Get the generative model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash",
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      }
    });

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log("Gemini response:", text);

    // Parse AI output safely
    try {
      const start = text.indexOf("{");
      const end = text.lastIndexOf("}");
      if (start === -1 || end === -1) {
        throw new Error("No JSON found in response");
      }
      const json = JSON.parse(text.slice(start, end + 1));
      return json.questions || [];
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", parseError);
      console.error("Response text:", text);
      throw new Error("Failed to parse AI response: " + parseError.message);
    }
  } catch (error) {
    console.error("Error in generateQuestionsWithGemini:", error);
    throw error;
  }
};
