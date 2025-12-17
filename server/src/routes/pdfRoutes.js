import express from "express";
import { extractTextFromPDF } from "../utils/pdfParser.js";

const router = express.Router();

router.post("/parse-pdf", async (req, res) => {
  try {
    const { path } = req.body;

    if (!path) {
      return res.status(400).json({ error: "File path is required" });
    }

    const text = await extractTextFromPDF(path);

    res.json({
      message: "PDF parsed successfully",
      text,
    });
  } catch (error) {
    console.error("Error parsing PDF:", error);
    res.status(500).json({ error: "Failed to parse PDF" });
    
;
  }
});

export default router;
