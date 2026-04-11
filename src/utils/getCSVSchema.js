import fs from "fs";
import csv from "csv-parser";

export async function getCSVSchema(filePath) {
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())

      .on("headers", (headers) => {
        resolve(headers);
      })

      .on("error", reject);
  });
}
