import * as z from "zod";

export const AddBudgetMemberParamsDto = z.object({
  budgetId: z.string().nonempty(),
});

export const AddBudgetMemberReqBodyDto = z.object({
  newMemberSub: z.string().nonempty(),
  newMemberRole: z.enum(["WRITER", "READER", "OWNER"]),
});
