import React, { useEffect, useState } from "react";

type RunResult = {
  runId: string;
  artifactsDir: string;
  files: { format: string; file: string; url: string }[];
  warnings: string[];
};

export default function App() {
  const [reports, setReports] = useState<string[]>([]);
  const [reportId, setReportId] = useState("");
  const [period, setPeriod] = useState("");
  const [outputs, setOutputs] = useState<string[]>(["pdf", "xlsx", "pptx"]);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/reports")
      .then((r) => r.json())
      .then((data) => {
        const list = data?.reports ?? [];
        setReports(list);
        setReportId(list[0] ?? "");
      })
      .catch(() => setReports([]));
  }, []);

  const toggleOutput = (fmt: string) => {
    setOutputs((prev) =>
      prev.includes(fmt) ? prev.filter((x) => x !== fmt) : [...prev, fmt]
    );
  };

  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!file) return setError("Selecciona un archivo CSV/XLSX.");
    if (!reportId) return setError("Selecciona un reporte.");

    const form = new FormData();
    form.append("file", file);
    form.append("reportId", reportId);
    if (period) form.append("period", period);
    if (outputs.length) form.append("outputs", outputs.join(","));

    setLoading(true);
    try {
      const res = await fetch("/api/run", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Error al generar reporte.");
      setResult(data);
    } catch (err: any) {
      setError(err?.message ?? "Error inesperado.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <div className="eyebrow">Admin Panel</div>
          <h1>Reporting Engine</h1>
          <p>Genera reportes ejecutivos listos para enviar.</p>
        </div>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Generar reporte</h2>
          <form onSubmit={run}>
            <label>
              Reporte
              <select value={reportId} onChange={(e) => setReportId(e.target.value)}>
                {reports.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>

            <label>
              Periodo
              <input
                type="text"
                placeholder="2026-02"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              />
            </label>

            <label>
              Archivo
              <input
                type="file"
                accept=".csv,.xlsx"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>

            <div className="outputs">
              <span>Salidas</span>
              {["pdf", "xlsx", "pptx"].map((fmt) => (
                <label key={fmt} className="checkbox">
                  <input
                    type="checkbox"
                    checked={outputs.includes(fmt)}
                    onChange={() => toggleOutput(fmt)}
                  />
                  {fmt.toUpperCase()}
                </label>
              ))}
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Generando..." : "Generar reporte"}
            </button>
          </form>

          {error && <div className="alert error">{error}</div>}
          {result && (
            <div className="alert ok">
              <div>Run ID: {result.runId}</div>
              {result.warnings?.length ? (
                <div>Warnings: {result.warnings.slice(0, 5).join(" | ")}</div>
              ) : null}
            </div>
          )}
        </section>

        <section className="card">
          <h2>Descargas</h2>
          {result?.files?.length ? (
            <ul className="downloads">
              {result.files.map((f) => (
                <li key={f.url}>
                  <span>{f.file}</span>
                  <a href={f.url} download>Descargar</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Genera un reporte para ver las descargas.</p>
          )}
        </section>
      </main>
    </div>
  );
}
