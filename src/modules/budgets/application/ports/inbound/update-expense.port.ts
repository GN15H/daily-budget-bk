import type { UpdateExpenseInput } from "../../use-cases/update-expense/update-expense.input.ts";

export abstract class UpdateExpensePort {
  abstract execute(updateCategoryInput: UpdateExpenseInput): Promise<void>;
}
