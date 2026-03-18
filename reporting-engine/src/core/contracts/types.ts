export type OutputFormat = "pdf" | "xlsx" | "pptx";

export type ReportRunRequest = {
  clientId: string;
  reportId: string;
  params: Record<string, any>;
  outputs: OutputFormat[];
};

export type RunContext = {
  runId: string;
  clientId: string;
  reportId: string;
  params: Record<string, any>;
  startedAt: Date;
  artifactsDir: string;
};

export type DatasetMap = Record<string, any[]>; // filas (normalizadas) por dataset

export type KpiMap = Record<string, { label: string; value: number | string; format?: string }>;

export type Narrative = {
  bullets: string[];
  summary?: string;
};

export type ReportResult = {
  runId: string;
  artifacts: { format: OutputFormat; path: string }[];
  warnings: string[];
};