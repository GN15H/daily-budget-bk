import * as z from "zod";

export const GetBudgetParamsDto = z.object({
  budgetId: z.string().nonempty(),
});
