export function buildPrompt({
  documentText,
  questionType,
  difficulty,
  numQuestions,
}) {
  return `
You are a system that outputs ONLY valid JSON.
Do not explain anything.
Do not add text before or after the JSON.
Do not use markdown.
Do not include comments.

Your task:
Generate questions strictly from the document below.

DOCUMENT:
"""
${documentText}
"""

RULES:
- Question type: ${questionType === "mcq" ? "multiple_choice" : "open_ended"}
- Difficulty: ${difficulty}
- Number of questions: ${numQuestions}

JSON FORMAT (this structure must be respected exactly):

{
  "questions": [
    {
      "id": 1,
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "answer": "string"
    }
  ]
}

IMPORTANT:
- If question type is open_ended, set "options" to []
- Always return exactly ${numQuestions} questions
- Return ONLY the JSON object
`;
}
