import * as z from "zod";

export const RegisterMonthBudgetParamsDto = z.object({
  budgetId: z.string().trim().nonempty(),
});
export const RegisterMonthBudgetReqBodyDto = z.object({
  monthValue: z.coerce.number().positive(),
  year: z.number().positive(),
  month: z.number().positive().min(1).max(12),
});
