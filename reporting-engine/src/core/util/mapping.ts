export function normalizeRows(rows: any[], mapping: Record<string, string[]>): any[] {
  // mapping: campo_normalizado -> aliases posibles
  return rows.map((r) => {
    const out: any = {};
    for (const [key, aliases] of Object.entries(mapping)) {
      const found = aliases.find((a) => a in r);
      out[key] = found ? r[found] : null;
    }
    return out;
  });
}