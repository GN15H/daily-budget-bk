import { BudgetRepositoryPort } from "../../../application/ports/outbound/budget-repository.port.ts";
import { BudgetAggregate } from "../../../domain/aggregates/budget.aggregate.ts";
import { BudgetMember } from "../../../domain/entities/budget-member.ts";
import { Category } from "../../../domain/entities/category.ts";

export class InMemoryBudgetRepositoryAdapter extends BudgetRepositoryPort {
  private aggregates: BudgetAggregate[];

  constructor() {
    super();
    const category = new Category({
      id: "1",
      budgetId: "1",
      name: "cate",
      description: "desc",
    });
    const member = new BudgetMember({
      sub: "1",
      role: "OWNER",
    });
    const member2 = new BudgetMember({
      sub: "2",
      role: "READER",
    });
    this.aggregates = [
      new BudgetAggregate({
        id: "1",
        name: "name",
        categories: [category],
        description: "desc",
        members: [member, member2],
      }),
    ];
  }

  async getAll(memberSub: string): Promise<BudgetAggregate[]> {
    return this.aggregates.filter((m) => m.hasMember(memberSub));
  }

  async findById(
    id: string,
    memberSub: string,
  ): Promise<BudgetAggregate | null> {
    const budget = this.aggregates.find(
      (a) => a.id == id && a.hasMember(memberSub),
    );
    return budget ?? null;
  }

  async add(budget: BudgetAggregate): Promise<void> {
    this.aggregates.push(budget);
  }

  async update(budget: BudgetAggregate): Promise<void> {
    const budgetToUpdate = this.aggregates.findIndex((a) => a.id == budget.id);
    if (budgetToUpdate == -1) {
      throw new Error("Budget to update does not exist");
    } else this.aggregates[budgetToUpdate] = budget;
  }
  printCategoryState() {
    this.aggregates.forEach((a) => console.log(a));
  }
}
