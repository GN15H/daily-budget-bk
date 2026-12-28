import type { DeleteExpenseInput } from "../../use-cases/delete-expense/delete-expense.input.ts";

export abstract class DeleteExpensePort {
  abstract execute(input: DeleteExpenseInput): Promise<void>;
}
