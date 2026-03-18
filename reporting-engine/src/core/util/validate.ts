import { z } from "zod";

export const SalesRow = z.object({
  date: z.string().min(4),
  amount: z.coerce.number().finite(),
  customer: z.string().min(1),
  segment: z.string().nullable().optional()
});

export type SalesRowType = z.infer<typeof SalesRow>;

export function validateRows<T>(rows: any[], schema: z.ZodSchema<T>) {
  const valid: T[] = [];
  const warnings: string[] = [];

  for (let i = 0; i < rows.length; i++) {
    const res = schema.safeParse(rows[i]);
    if (!res.success) {
      warnings.push(`Row ${i + 1}: ${res.error.issues[0]?.message}`);
      continue;
    }
    valid.push(res.data);
  }

  return { valid, warnings };
}
