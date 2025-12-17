export function safeJsonParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON object found in AI response");
    }

    return JSON.parse(text.slice(start, end + 1));
  }
}
