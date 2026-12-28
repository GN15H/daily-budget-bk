import * as z from "zod";

export const GetMonthBudgetParamsDto = z.object({
  budgetId: z.string().nonempty(),
});
export const GetMonthBudgetQueryDto = z.object({
  year: z.coerce.number().positive(),
  month: z.coerce.number().min(1).max(12),
});
