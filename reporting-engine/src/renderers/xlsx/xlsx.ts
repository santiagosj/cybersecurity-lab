import ExcelJS from "exceljs";
import path from "node:path";
import fs from "node:fs";

export async function renderXlsx(opts: {
  outPath: string;
  kpis: { label: string; value: any }[];
  rows: any[];
}) {
  const wb = new ExcelJS.Workbook();
  const summary = wb.addWorksheet("Resumen");
  const detail = wb.addWorksheet("Detalle");

  summary.addRow(["KPI", "Valor"]);
  for (const k of opts.kpis) summary.addRow([k.label, k.value]);

  detail.columns = Object.keys(opts.rows[0] ?? {}).map((k) => ({ header: k, key: k, width: 20 }));
  for (const r of opts.rows) detail.addRow(r);

  fs.mkdirSync(path.dirname(opts.outPath), { recursive: true });
  await wb.xlsx.writeFile(opts.outPath);
}