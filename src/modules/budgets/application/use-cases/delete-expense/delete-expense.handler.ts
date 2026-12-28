import { BudgetNotFoundError } from "../../errors/budget-not-found.error.ts";
import { ExpenseNotFoundError } from "../../errors/expense-not-found.error.ts";
import { DeleteExpensePort } from "../../ports/inbound/delete-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/outbound/budget-repository.port.ts";
import type { ExpenseRepositoryPort } from "../../ports/outbound/expense-repository.port.ts";
import type { DeleteExpenseInput } from "./delete-expense.input.ts";

export class DeleteExpenseHandler extends DeleteExpensePort {
  private readonly budgetRepository: BudgetRepositoryPort;
  private readonly expenseRepository: ExpenseRepositoryPort;

  constructor(
    budgetRepository: BudgetRepositoryPort,
    expenseRepository: ExpenseRepositoryPort,
  ) {
    super();
    this.budgetRepository = budgetRepository;
    this.expenseRepository = expenseRepository;
  }
  async execute(input: DeleteExpenseInput): Promise<void> {
    const [budget, expense] = await Promise.all([
      this.budgetRepository.findById(input.budgetId),
      this.expenseRepository.findById(input.expenseId),
    ]);
    if (!budget?.hasMember(input.memberSub)) {
      throw new BudgetNotFoundError();
    }
    budget.assertCanWrite(input.memberSub);
    if (expense == null) {
      throw new ExpenseNotFoundError();
    }
    await this.expenseRepository.delete(expense.id);
  }
}
