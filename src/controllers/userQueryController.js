import { userQueryParser } from "../services/geminiAiService.js";
import { analyzeData } from "../utils/dataAnalyser.js";
import { getCSVSchema } from "../utils/getCSVSchema.js";

export async function handleUserQuery(req, res) {
  try {
    console.log("Request received:", req.body);
    const { fileId, query } = req.body;

    if (!fileId || !query) {
      return res.status(400).json({
        success: false,
        message: "fileId and query are required",
      });
    }

    const filePath = `uploads/${fileId}`;

    //  Get CSV columns
    const columns = await getCSVSchema(filePath);

    // Send columns + query to AI
    const parsedOperations = await userQueryParser(query, columns);

    //  Analyze data
    const result = await analyzeData(filePath, parsedOperations);

    res.status(200).json({
      query,
      columns,
      parsedOperations,
      result,
    });
  } catch (error) {
    console.error("Query Processing Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to process user query",
      error: error.message,
    });
  }
}
export async function test(req, res) {
  console.log("router is working");
  return res.json("router is working");
}
// import { userQueryParser } from "../services/geminiAiService.js";
// import { analyzeData } from "../utils/dataAnalyser.js";

// export async function handleUserQuery(request, response) {
//   try {
//     const { fileId, query } = request.body;

//     // Validate input
//     if (!fileId || !query) {
//       return response.status(400).json({
//         success: false,
//         message: "fileId and query are required",
//       });
//     }

//     const filePath = `uploads/${fileId}`;

//     // Call Gemini AI parser
//     const parsedOperations = await userQueryParser(query);
//     const result = await analyzeData(filePath, parsedOperations);

//     return response.status(200).json({
//       query,
//       parsedOperations,
//       result,
//     });
//   } catch (error) {
//     console.error("Query Processing Error:", error);

//     return response.status(500).json({
//       success: false,
//       message: "Failed to process user query",
//       error: error.message,
//     });
//   }
// }
