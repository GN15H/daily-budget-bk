import { RegisterExpensePort } from "../../ports/input/register-expense.port.ts";
import type { BudgetRepositoryPort } from "../../ports/output/budget-repository.port.ts";
import type { MonthBudgetRepositoryPort } from "../../ports/output/month-budget-repository.port.ts";
import type { RegisterExpenseInput } from "./register-expense.input.ts";

export class RegisterExpenseHandler extends RegisterExpensePort {
  protected monthBudgetRepository: MonthBudgetRepositoryPort;
  protected budgetRepository: BudgetRepositoryPort;

  constructor(
    monthBudgetRepository: MonthBudgetRepositoryPort,
    budgetRepository: BudgetRepositoryPort,
  ) {
    super();
    this.monthBudgetRepository = monthBudgetRepository;
    this.budgetRepository = budgetRepository;
  }

  async execute(registerExpenseInput: RegisterExpenseInput): Promise<void> {
    const monthBudget = await this.monthBudgetRepository.findByIdAndDate(
      registerExpenseInput.budgetId,
      registerExpenseInput.date,
    );
    if (monthBudget == null) {
      throw new Error("Budget does not exist");
    }

    const budget = await this.budgetRepository.findById(
      registerExpenseInput.budgetId,
    );

    const relatedCategory = budget
      ?.getCategories()
      .find((c) => c.id == registerExpenseInput.categoryId);

    if (relatedCategory == null) {
      throw new Error("Category does not exist");
    }

    monthBudget.registerExpense({
      value: registerExpenseInput.value,
      categoryId: registerExpenseInput.categoryId,
      date: registerExpenseInput.date,
    });

    await this.monthBudgetRepository.save(monthBudget);
  }
}
