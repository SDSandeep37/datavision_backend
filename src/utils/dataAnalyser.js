import fs from "fs";
import csv from "csv-parser";

export async function analyzeData(filePath, operation) {
  const rows = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => rows.push(data))

      .on("end", () => {
        if (!operation || typeof operation !== "object") {
          return {
            success: false,
            message: "Invalid AI operation response",
          };
        }

        const { operation: op, column, metric, limit } = operation;

        // TOP
        if (op === "top") {
          const sorted = rows.sort(
            (a, b) => Number(b[metric]) - Number(a[metric]),
          );

          return resolve(sorted.slice(0, limit || 5));
        }

        // SUM
        if (op === "sum") {
          const total = rows.reduce((acc, row) => acc + Number(row[metric]), 0);

          return resolve({ total });
        }

        // AVG
        if (op === "avg") {
          const total = rows.reduce((acc, row) => acc + Number(row[metric]), 0);

          const avg = total / rows.length;

          return resolve({ average: avg });
        }

        // COUNT
        if (op === "count") {
          return resolve({ count: rows.length });
        }

        // GROUP BY
        if (op === "groupby") {
          const result = {};

          rows.forEach((row) => {
            const key = row[column];

            if (!result[key]) {
              result[key] = 0;
            }

            result[key] += Number(row[metric] || 1);
          });

          return resolve(result);
        }

        // FILTER
        if (op === "filter") {
          const filtered = rows.filter((row) => {
            return operation.filters.every((f) => row[f.column] === f.value);
          });

          return resolve(filtered);
        }

        resolve(rows);
      })

      .on("error", reject);
  });
}

// import fs from "fs";
// import csv from "csv-parser";

// export async function analyzeData(filePath, operation) {
//   const rows = [];

//   return new Promise((resolve, reject) => {
//     fs.createReadStream(filePath)
//       .pipe(csv())
//       .on("data", (data) => rows.push(data))
//       .on("end", () => {
//         if (operation.operation === "top") {
//           const sorted = rows.sort(
//             (a, b) => b[operation.metric] - a[operation.metric],
//           );

//           resolve(sorted.slice(0, operation.limit));
//         } else if (operation.operation === "sum") {
//           const sum = rows.reduce(
//             (acc, row) => acc + Number(row[operation.metric]),
//             0,
//           );

//           resolve({ total: sum });
//         } else {
//           resolve(rows);
//         }
//       })
//       .on("error", reject);
//   });
// }
