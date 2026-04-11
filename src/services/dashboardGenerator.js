import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateDashboard(columns, sampleData) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are a data visualization expert.

Dataset columns:
${columns.join(", ")}

Sample data:
${JSON.stringify(sampleData).slice(0, 500)}

Generate useful charts for a dashboard.

Rules:
- return ONLY JSON
- choose best columns
- max 4 charts

Format:

{
 "dashboard":[
   {
    "title":"",
    "chart":"bar | line | pie | table",
    "x":"column",
    "y":"column"
   }
 ]
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;

    let text = response.text();
    text = text.replace(/```json|```/g, "").trim();

    return JSON.parse(text);
  } catch (err) {
    console.error("Dashboard AI error", err);

    return { dashboard: [] };
  }
}
