import path from "node:path";

import { readCsv } from "../../../../src/datasources/csv";
import { readExcel } from "../../../../src/datasources/excel";
import { normalizeRows } from "../../../../src/core/util/mapping";
import { validateRows, SalesRow } from "../../../../src/core/util/validate";
import type { SalesRowType } from "../../../../src/core/util/validate";
import { renderLineChartPng } from "../../../../src/renderers/charts/chart";
import { renderPdfFromHtmlTemplate } from "../../../../src/renderers/pdf/pdf";
import { renderXlsx } from "../../../../src/renderers/xlsx/xlsx";
import { renderPptx } from "../../../../src/renderers/pptx/pptx";
import type { ReportConfig } from "../../../../src/core/contracts/reportConfig";

export async function runSalesMonthly(ctx: {
  clientId: string;
  params: any;
  artifactsDir: string;
  config: ReportConfig;
}) {
  const cfg = ctx.config;

  // 1) Ingest
  const datasetKey = ctx.params.datasetKey ?? "sales";
  const dataset = cfg.datasets[datasetKey];
  if (!dataset) throw new Error(`Dataset not found: ${datasetKey}`);

  const inputPath = ctx.params.inputPath ?? dataset.path;
  const raw =
    dataset.format === "xlsx"
      ? await readExcel(inputPath, dataset.sheet)
      : readCsv(inputPath);

  // 2) Mapping
  const mapped = normalizeRows(raw, cfg.datasets.sales.mapping);

  // 3) Validate
  const { valid, warnings } = validateRows<SalesRowType>(mapped, SalesRow);

  // 4) Compute KPIs (simple MVP)
  const revenue = valid.reduce((acc: number, r: SalesRowType) => acc + r.amount, 0);
  const orders = valid.length;
  const uniqCustomers = new Set(valid.map((r: any) => r.customer)).size;
  const aov = orders ? revenue / orders : 0;

  const kpis = {
    revenue: { label: "Ingresos", value: Math.round(revenue) },
    orders: { label: "Órdenes", value: orders },
    aov: { label: "Ticket Promedio", value: Math.round(aov) }
  };

  // 5) Chart (por día)
  // Nota: asumo date ya viene en formato YYYY-MM-DD. Si no, normalizamos después.
  const byDay = new Map<string, number>();
  for (const r of valid as any[]) {
    byDay.set(r.date, (byDay.get(r.date) ?? 0) + r.amount);
  }
  const labels = [...byDay.keys()].sort();
  const data = labels.map((d) => byDay.get(d) ?? 0);

  const outputs = ctx.params.outputs ?? cfg.outputs ?? ["pdf", "xlsx", "pptx"];
  const needsChart = outputs.includes("pdf") || outputs.includes("pptx");
  const chartPath = path.join(ctx.artifactsDir, "charts", "revenue_by_day.png");
  if (needsChart) {
    await renderLineChartPng({ title: "Ingresos", labels, data, outPath: chartPath });
  }

  // 6) Narrative (determinista)
  const bullets: string[] = [];
  bullets.push(`Ingresos totales: ${kpis.revenue.value}`);
  bullets.push(`Se registraron ${orders} operaciones en el período.`);
  if (aov > 0) bullets.push(`Ticket promedio estimado: ${kpis.aov.value}.`);

  // 7) Render PDF
  const kpisHtml = Object.values(kpis)
    .map((k) => `<div class="kpi"><div>${k.label}</div><div style="font-size:24px">${k.value}</div></div>`)
    .join("");

  const bulletsHtml = bullets.map((b) => `<li>${b}</li>`).join("");

  const artifacts: string[] = [];
  if (outputs.includes("pdf")) {
    const pdfOut = path.join(ctx.artifactsDir, "report.pdf");
    await renderPdfFromHtmlTemplate({
      templatePath: path.join("clients", ctx.clientId, "templates", "pdf", "report.html"),
      outPdfPath: pdfOut,
      vars: {
        title: cfg.title,
        company_name: cfg.brand.company_name,
        period: ctx.params.period ?? "N/A",
        kpis_html: kpisHtml,
        bullets_html: bulletsHtml,
        chart_path: chartPath
      }
    });
    artifacts.push(pdfOut);
  }

  // 8) Render XLSX
  if (outputs.includes("xlsx")) {
    const xlsxOut = path.join(ctx.artifactsDir, "report.xlsx");
    await renderXlsx({
      outPath: xlsxOut,
      kpis: Object.values(kpis).map((k) => ({ label: k.label, value: k.value })),
      rows: valid as any[]
    });
    artifacts.push(xlsxOut);
  }

  // 9) Render PPTX
  if (outputs.includes("pptx")) {
    const pptxOut = path.join(ctx.artifactsDir, "report.pptx");
    await renderPptx({
      outPath: pptxOut,
      title: cfg.title,
      period: ctx.params.period ?? "N/A",
      kpis: Object.values(kpis).map((k) => ({ label: k.label, value: k.value })),
      chartPngPath: chartPath,
      bullets
    });
    artifacts.push(pptxOut);
  }

  return {
    warnings,
    artifacts
  };
}
