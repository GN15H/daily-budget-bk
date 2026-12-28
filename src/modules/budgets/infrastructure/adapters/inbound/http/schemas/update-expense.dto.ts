import * as z from "zod";

export const UpdateExpenseParamsDto = z.object({
  budgetId: z.string().trim().nonempty(),
  monthBudgetId: z.string().trim().nonempty(),
  expenseId: z.string().trim().nonempty(),
});
export const UpdateExpenseReqBodyDto = z.object({
  tag: z.string().trim().nonempty(),
  value: z.number().positive(),
  categoryId: z.string().trim().nonempty(),
});
