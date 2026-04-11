// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function userQueryParser(query) {
//   const response = await openai.chat.completions.create({
//     model: "gpt-4.1-mini",
//     messages: [
//       {
//         role: "system",
//         content: `You are a data analysis assistant.

//       Convert the user query into JSON.

//       Return ONLY JSON.

//       Example:

//       User: Top 5 products by sales

//       Output:
//       {
//       "operation":"top",
//       "column":"product",
//       "metric":"sales",
//       "limit":5
//       }`,
//       },
//       {
//         role: "user",
//         content: query,
//       },
//     ],
//   });

//   const result = response.choices[0].message.content;
//   return JSON.parse(result);
// }
