import * as z from "zod";

export const GetMonthExpensesParamsDto = z.object({
  monthBudgetId: z.string().nonempty(),
});
