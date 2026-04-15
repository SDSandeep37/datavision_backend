import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function userQueryParser(query, columns) {
  const model = genAI.getGenerativeModel({
    // model: "gemini-2.5-flash",
    model: "gemini-2.5-flash-lite",
  });
  const prompt = `
  You are a data analysis assistant.

  Dataset columns:
  ${columns.join(", ")}

  Your task:
  Convert the user query into structured JSON and suggest a chart and explanation.

  Rules:
  - Use ONLY the provided columns
  - Return ONLY valid JSON
  - No markdown
  - Choose best chart type

  Chart rules:
  - bar → comparison
  - line → trends over time
  - pie → distribution
  - table → raw data

  JSON format:
  {
    "operation": "top | sum | avg | count | filter | groupby",
    "column": "column name",
    "metric": "metric column",
    "limit": number,
    "filters": [],
    "chart": "bar | line | pie | table",
    "explanation": "Explain what the analysis will show"
  }

  User Query: ${query}
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    // remove markdown formatting
    text = text.replace(/```json|```/g, "").trim();

    return JSON.parse(text);
  } catch (error) {
    console.error("AI Parsing Error:", error);
    return null;
  }
}
