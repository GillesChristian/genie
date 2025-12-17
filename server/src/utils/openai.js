import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Missing OPENAI_API_KEY in environment");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateQuestionsWithOpenAI = async (documentText, questionType, difficulty, numQuestions) => {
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

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert question generator. Always return valid JSON only, without any markdown or additional text."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2048,
      response_format: { type: "json_object" }
    });

    const text = completion.choices[0].message.content;
    console.log("OpenAI response:", text);

    // Parse AI output safely
    try {
      const json = JSON.parse(text);
      return json.questions || [];
    } catch (parseError) {
      console.error("Failed to parse OpenAI response:", parseError);
      console.error("Response text:", text);
      throw new Error("Failed to parse AI response: " + parseError.message);
    }
  } catch (error) {
    console.error("Error in generateQuestionsWithOpenAI:", error);
    throw error;
  }
};
