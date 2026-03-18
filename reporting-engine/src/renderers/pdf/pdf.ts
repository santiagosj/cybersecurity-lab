import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

function tpl(s: string, vars: Record<string, string>) {
  return s.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] ?? ""));
}

export async function renderPdfFromHtmlTemplate(opts: {
  templatePath: string;
  outPdfPath: string;
  vars: Record<string, string>;
}) {
  const html = fs.readFileSync(opts.templatePath, "utf-8");
  const filled = tpl(html, opts.vars);

  fs.mkdirSync(path.dirname(opts.outPdfPath), { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Para que <img src="..."> funcione con paths locales:
  const baseDir = path.dirname(opts.templatePath);
  const baseURL = `file://${baseDir}/`;
  await page.setContent(filled, { waitUntil: "load", baseURL });

  await page.pdf({
    path: opts.outPdfPath,
    format: "A4",
    printBackground: true
  });

  await browser.close();
}
