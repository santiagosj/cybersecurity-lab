import { z } from "zod";

export const DatasetSchema = z.object({
  path: z.string().min(1),
  format: z.enum(["csv", "xlsx"]),
  sheet: z.string().optional(),
  mapping: z.record(z.array(z.string().min(1)))
});

export const KpiSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  op: z.enum(["sum", "avg", "count", "min", "max"]),
  field: z.string().min(1),
  format: z.string().optional()
});

export const ReportConfigSchema = z.object({
  title: z.string().min(1),
  brand: z.object({
    company_name: z.string().min(1),
    primary_color: z.string().optional(),
    logo_path: z.string().optional()
  }),
  datasets: z.record(DatasetSchema),
  kpis: z.array(KpiSchema).default([]),
  outputs: z.array(z.enum(["pdf", "xlsx", "pptx"])).default(["pdf", "xlsx", "pptx"]),
  narrative: z
    .object({
      bullets: z.array(z.string().min(1)).default([])
    })
    .optional()
});

export type ReportConfig = z.infer<typeof ReportConfigSchema>;
