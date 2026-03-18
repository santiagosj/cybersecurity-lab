import fs from "node:fs";
import Papa from "papaparse";

export function readCsv(path: string): any[] {
  const raw = fs.readFileSync(path, "utf-8");
  const parsed = Papa.parse(raw, { header: true, skipEmptyLines: true });
  if (parsed.errors?.length) {
    throw new Error(`CSV parse error: ${parsed.errors[0]?.message}`);
  }
  return parsed.data as any[];
}