import { userQueryParser } from "../services/openAiService.js";

export async function handleUserQuery(request, response) {
  try {
    const { fileId, query } = request.body;
    // check both filed available
    if (!fileId || !query) {
      return response.status(400).json({
        message: "fileId and query are required",
      });
    }

    const filePath = `uploads/${fileId}`;

    const operation = await userQueryParser(query);

    response.json({
      userQuery: query,
      filePath,
      parsedOperations: operation,
    });
  } catch (error) {
    return response.status(500).json({
      error: error.message,
    });
  }
}
