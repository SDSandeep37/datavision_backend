import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function userQueryParser(query, columns) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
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

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export async function userQueryParser(query) {
//   const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//   const prompt = `
// You are an AI that converts natural language data queries into structured JSON.

// Rules:
// - Return ONLY valid JSON
// - No markdown
// - No extra text

// JSON format:
// {
//   "operation": "top | sum | avg | count | filter | groupby",
//   "column": "column name",
//   "metric": "metric column",
//   "limit": number,
//   "filters": []
// }

// Example 1:
// User: Top 5 products by sales
// Output:
// {
//   "operation": "top",
//   "column": "product",
//   "metric": "sales",
//   "limit": 5
// }

// Example 2:
// User: Average revenue per region
// Output:
// {
//   "operation": "avg",
//   "column": "region",
//   "metric": "revenue"
// }

// User Query: ${query}
// `;

//   try {
//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     let text = response.text();

//     // Clean markdown if Gemini returns ```json
//     text = text.replace(/```json|```/g, "").trim();

//     return JSON.parse(text);
//   } catch (error) {
//     console.error("AI Parsing Error:", error);
//     return null;
//   }
// }
