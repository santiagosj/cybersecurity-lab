import { runReport } from "./core/pipeline/runReport";

function arg(name: string) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const clientId = arg("client") ?? "acme";
  const reportId = arg("report") ?? "sales_monthly";
  const period = arg("period") ?? "2026-02";

  const result = await runReport({ clientId, reportId, params: { period } });

  console.log("✅ Report generated");
  console.log("runId:", result.runId);
  console.log("artifactsDir:", result.artifactsDir);
  console.log("artifacts:", result.artifacts);
  if (result.warnings?.length) console.log("warnings:", result.warnings.slice(0, 10));
}

main().catch((e) => {
  console.error("❌ Error:", e.message);
  process.exit(1);
});