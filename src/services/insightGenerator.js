import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateInsights(columns, sampleData, query) {
  const model = genAI.getGenerativeModel({
    // model: "gemini-2.5-flash",
    model: "gemini-2.5-flash-lite",
  });
  let prompt = "";
  if (!query) {
    prompt = `
    You are a data analyst.

    Dataset columns:
    ${columns.join(", ")}

    Sample data:
    ${JSON.stringify(sampleData)}

    Analyze the data and return insights.

    Return ONLY JSON:

    {
    "insights":[
      {
        "title":"",
        "description":""
      }
    ]
    }
    `;
  }
  prompt = `
You are a data analyst.

Dataset columns:
${columns.join(", ")}

Sample data:
${JSON.stringify(sampleData)}

Analyze the data and return insights.

Return ONLY JSON:

{
 "insights":[
   {
     "title":"",
     "description":""
   }
 ]
}
  User Query: ${query}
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
