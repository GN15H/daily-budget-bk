import * as z from "zod";

export const UpdateCategoryParamsDto = z.object({
  budgetId: z.string().trim().nonempty(),
  categoryId: z.string().trim().nonempty(),
});
export const UpdateCategoryReqBodyDto = z.object({
  name: z.string().trim().nonempty(),
  description: z.string().trim(),
});
