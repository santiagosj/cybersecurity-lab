import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";

import YAML from "yaml";
import { runSalesMonthly } from "../../../clients/acme/reports/sales_monthly/report";
import { ReportConfigSchema } from "../contracts/reportConfig";

export async function runReport(req: { clientId: string; reportId: string; params: any }) {
  const datePrefix = new Date().toISOString().slice(0, 10);
  const runId = `${datePrefix}_${crypto.randomUUID()}`;
  const artifactsDir = path.join("output", req.clientId, req.reportId, runId);
  fs.mkdirSync(artifactsDir, { recursive: true });

  const configPath = path.join("clients", req.clientId, "config", "report.yaml");
  const rawConfig = YAML.parse(fs.readFileSync(configPath, "utf-8"));
  const parsedConfig = ReportConfigSchema.safeParse(rawConfig);
  if (!parsedConfig.success) {
    const first = parsedConfig.error.issues[0];
    throw new Error(`Invalid report config: ${first.path.join(".")} ${first.message}`);
  }
  const config = parsedConfig.data;

  // MVP: router simple por reportId (después hacemos registry automático)
  if (req.clientId === "acme" && req.reportId === "sales_monthly") {
    const res = await runSalesMonthly({
      clientId: req.clientId,
      params: req.params,
      artifactsDir,
      config
    });
    return { runId, artifactsDir, ...res };
  }

  throw new Error(`Unknown report: ${req.clientId}/${req.reportId}`);
}
