import OpenAI from "openai";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const client = new OpenAI();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question) {
      return res.status(400).json({
        error: "Please enter a question."
      });
    }

    const response = await client.responses.create({
      model: "gpt-5.6",
      input: question
    });

    res.json({
      answer: response.output_text
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "AI request failed."
    });

  }
});

app.listen(3000, () => {
  console.log("StudySphere AI running at http://localhost:3000");
});
