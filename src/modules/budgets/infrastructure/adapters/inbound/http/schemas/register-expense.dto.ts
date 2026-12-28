import * as z from "zod";

export const RegisterExpenseParamsDto = z.object({
  budgetId: z.string().trim().nonempty(),
  monthBudgetId: z.string().trim().nonempty(),
});
export const RegisterExpenseReqBodyDto = z.object({
  tag: z.string().trim().nonempty(),
  value: z.number().positive(),
  year: z.number().positive(),
  month: z.number().positive(),
  day: z.number().positive(),
  categoryId: z.string().trim().nonempty(),
});
