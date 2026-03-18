import fs from "node:fs";
import path from "node:path";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";

const width = 1000;
const height = 500;

export async function renderLineChartPng(opts: {
  title: string;
  labels: string[];
  data: number[];
  outPath: string;
}) {
  const canvas = new ChartJSNodeCanvas({ width, height, backgroundColour: "white" });

  const config: any = {
    type: "line",
    data: {
      labels: opts.labels,
      datasets: [{ label: opts.title, data: opts.data }]
    },
    options: { responsive: false }
  };

  const buffer = await canvas.renderToBuffer(config);
  fs.mkdirSync(path.dirname(opts.outPath), { recursive: true });
  fs.writeFileSync(opts.outPath, buffer);
}