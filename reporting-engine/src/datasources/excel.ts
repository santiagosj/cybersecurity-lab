import ExcelJS from "exceljs";

export async function readExcel(path: string, sheetName?: string): Promise<any[]> {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(path);

  const ws = sheetName ? wb.getWorksheet(sheetName) : wb.worksheets[0];
  if (!ws) return [];

  const headerRow = ws.getRow(1);
  const headerValues = Array.isArray(headerRow.values) ? headerRow.values : [];
  const headers = headerValues
    .slice(1)
    .map((v) => (v === null || v === undefined ? "" : String(v).trim()));

  const rows: any[] = [];
  for (let i = 2; i <= ws.rowCount; i++) {
    const row = ws.getRow(i);
    const obj: Record<string, any> = {};
    let hasValues = false;
    for (let c = 1; c <= headers.length; c++) {
      const key = headers[c - 1] || `col_${c}`;
      const value = row.getCell(c).value ?? null;
      if (value !== null && value !== undefined && value !== "") hasValues = true;
      obj[key] = value;
    }
    if (hasValues) rows.push(obj);
  }

  return rows;
}
