import { Readable } from "stream";
import csvParser from "csv-parser";

export async function fetchNifty50List() {
  const response = await fetch("https://archives.nseindia.com/content/indices/ind_nifty50list.csv");

  const csv = await response.text();
  const records = [];

  await new Promise((resolve, reject) => {
    Readable.from([csv])
      .pipe(csvParser({ separator: ",", skipLines: 0 }))
      .on("data", (data) => records.push(data))
      .on("end", resolve)
      .on("error", reject);
  });

  return records.map((record) => ({
    symbol: record.Symbol + ".NS",
    name: record["Company Name"],
  }));
}
