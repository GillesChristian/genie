import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent("Hello Gemini, write a short poem about learning AI.");
  console.log(result.response.text());
}

run();
