import * as z from "zod";

export const RegisterCategoryParamsDto = z.object({
  budgetId: z.string().trim().nonempty(),
});
export const RegisterCategoryReqBodyDto = z.object({
  name: z.string().trim().nonempty(),
  description: z.string().trim(),
});
