import * as z from "zod";

export const RegisterBudgetReqBodyDto = z.object({
  name: z.string().trim().nonempty(),
  description: z.string().trim(),
});
