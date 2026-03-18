import express from "express";
import path from "node:path";
import fs from "node:fs";
import multer from "multer";

import { runReport } from "./core/pipeline/runReport";

const CLIENT_ID = process.env.CLIENT_ID ?? "acme";
const DEFAULT_REPORT = process.env.DEFAULT_REPORT ?? "sales_monthly";
const PORT = Number(process.env.PORT ?? 4173);

const app = express();

const inputDir = path.join("input", CLIENT_ID);
fs.mkdirSync(inputDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, inputDir),
  filename: (_req, file, cb) => {
    const ts = new Date().toISOString().replace(/[:.]/g, "-");
    const safe = file.originalname.replace(/[^\w.\-]+/g, "_");
    cb(null, `${ts}_${safe}`);
  }
});
const upload = multer({ storage });

app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/reports", (_req, res) => {
  res.json({ clientId: CLIENT_ID, reports: [DEFAULT_REPORT] });
});

app.post("/api/run", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Missing file" });

    const reportId = (req.body.reportId as string | undefined) ?? DEFAULT_REPORT;
    const period = (req.body.period as string | undefined) ?? "N/A";
    const outputs = typeof req.body.outputs === "string"
      ? req.body.outputs.split(",").map((s) => s.trim()).filter(Boolean)
      : undefined;
    const datasetKey = (req.body.datasetKey as string | undefined) ?? "sales";

    const result = await runReport({
      clientId: CLIENT_ID,
      reportId,
      params: {
        period,
        inputPath: req.file.path,
        datasetKey,
        outputs
      }
    });

    const files = result.artifacts.map((p: string) => {
      const rel = path.relative("output", p);
      const parts = rel.split(path.sep);
      const [clientId, repId, runId, file] = parts;
      return {
        format: path.extname(file).slice(1),
        file,
        url: `/api/files/${clientId}/${repId}/${runId}/${file}`
      };
    });

    res.json({
      runId: result.runId,
      artifactsDir: result.artifactsDir,
      files,
      warnings: result.warnings ?? []
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message ?? "Unknown error" });
  }
});

app.get("/api/files/:clientId/:reportId/:runId/:file", (req, res) => {
  const { clientId, reportId, runId, file } = req.params;
  const target = path.join("output", clientId, reportId, runId, file);
  if (!fs.existsSync(target)) return res.status(404).json({ error: "Not found" });
  res.sendFile(path.resolve(target));
});

app.use("/", express.static(path.join("ui", "dist")));

app.listen(PORT, () => {
  console.log(`Admin UI running on http://localhost:${PORT}`);
});
