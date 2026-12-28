import * as z from "zod";

export const DeleteExpenseParamsDto = z.object({
  budgetId: z.string().trim().nonempty(),
  monthBudgetId: z.string().trim().nonempty(),
  expenseId: z.string().trim().nonempty(),
});
