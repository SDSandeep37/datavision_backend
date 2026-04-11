import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function userQueryParser(query, columns) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are a data analysis assistant.

The dataset has the following columns:
${columns.join(", ")}

Convert the user query into structured JSON.

Rules:
- Use ONLY the provided columns
- Return ONLY valid JSON
- No explanation
- No markdown

JSON format:
{
  "operation": "top | sum | avg | count | filter | groupby",
  "column": "column name",
  "metric": "metric column",
  "limit": number,
  "filters": []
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
