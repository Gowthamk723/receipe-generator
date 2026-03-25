import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

app.post("/generate", async (req, res) => {
  try {
    const { ingredients, servings } = req.body;

    const prompt = `
Respond ONLY in valid JSON. No markdown, no explanation.

{
  "recipeName": string,
  "servings": number,
  "ingredients": [
    { "name": string, "quantity": string }
  ],
  "instructions": [string]
}

Ingredients: ${ingredients}
Servings: ${servings}
`;

    const response = await axios.post(
      GEMINI_URL,
      {
        model: "gemini-2.5-flash",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    
    const raw = response.data.choices[0].message.content;
    const cleaned = raw.replace(/```json|```/g, "").trim();

    const recipe = JSON.parse(cleaned);
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: "Failed to generate recipe" });
  }
});

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
