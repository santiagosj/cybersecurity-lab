import pptxgen from "pptxgenjs";
import path from "node:path";
import fs from "node:fs";

export async function renderPptx(opts: {
  outPath: string;
  title: string;
  period: string;
  kpis: { label: string; value: any }[];
  chartPngPath: string;
  bullets: string[];
}) {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";

  // Slide 1
  const s1 = pptx.addSlide();
  s1.addText(opts.title, { x: 0.5, y: 0.7, w: 12, h: 1, fontSize: 36 });
  s1.addText(`Periodo: ${opts.period}`, { x: 0.5, y: 1.6, w: 12, h: 0.5, fontSize: 16 });

  // Slide 2 - KPIs
  const s2 = pptx.addSlide();
  s2.addText("KPIs principales", { x: 0.5, y: 0.4, w: 12, h: 0.6, fontSize: 28 });
  let x = 0.7, y = 1.3;
  const kpis = opts.kpis.slice(0, 6);
  for (const k of kpis) {
    s2.addShape(pptx.ShapeType.roundRect, { x, y, w: 3.8, h: 1.2 });
    s2.addText(k.label, { x: x + 0.2, y: y + 0.15, w: 3.4, h: 0.4, fontSize: 14 });
    s2.addText(String(k.value), { x: x + 0.2, y: y + 0.55, w: 3.4, h: 0.6, fontSize: 24 });
    x += 4.1;
    if (x > 9.0) { x = 0.7; y += 1.5; }
  }

  // Slide 3 - Chart + conclusiones
  const s3 = pptx.addSlide();
  s3.addText("Tendencia", { x: 0.5, y: 0.4, w: 12, h: 0.6, fontSize: 28 });

  if (fs.existsSync(opts.chartPngPath)) {
    s3.addImage({ path: opts.chartPngPath, x: 0.6, y: 1.2, w: 7.6, h: 4.2 });
  }

  s3.addText("Conclusiones", { x: 8.5, y: 1.2, w: 4.5, h: 0.5, fontSize: 18 });
  const bullets = opts.bullets.map((b) => `• ${b}`).join("\n");
  s3.addText(bullets, { x: 8.5, y: 1.7, w: 4.5, h: 4.0, fontSize: 14 });

  fs.mkdirSync(path.dirname(opts.outPath), { recursive: true });
  await pptx.writeFile({ fileName: opts.outPath });
}
