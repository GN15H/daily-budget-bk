import {
  BudgetMember,
  type BudgetMemberRole,
} from "../entities/budget-member.ts";
import { Category } from "../entities/category.ts";
import { BudgetNameError } from "../errors/budget-name.error.ts";
import { BudgetNotOwnerError } from "../errors/budget-not-owner.error.ts";
import { BudgetWriteForbiddenError } from "../errors/budget-write-forbidden.error.ts";
import { CategoryNameDuplicateError } from "../errors/category-name-duplicate.error.ts";
import { CategoryNameError } from "../errors/category-name.error.ts";
import { CategoryNotRelatedError } from "../errors/category-not-related.error.ts";
import { DuplicateBudgetMemberError } from "../errors/duplicate-budget-member.error.ts";

export interface BudgetAggregateProps {
  id: string;
  name: string;
  description: string;
  categories: Category[];
  members: BudgetMember[];
}

export class BudgetAggregate {
  public readonly id: string;
  public readonly name: string;
  description: string;
  private categories: Category[];
  private _members: BudgetMember[];

  constructor({
    id: budgetId,
    name,
    description,
    categories,
    members,
  }: BudgetAggregateProps) {
    this.id = budgetId;
    this.name = name;
    this.description = description;
    this.categories = categories;
    this._members = members;
  }

  static create({
    name,
    description,
    creatorSub,
  }: {
    name: string;
    description: string;
    creatorSub: string;
  }): BudgetAggregate {
    if (name.length == 0) {
      throw new BudgetNameError();
    }

    return new BudgetAggregate({
      id: crypto.randomUUID(),
      name: name,
      description: description,
      categories: [],
      members: [new BudgetMember({ sub: creatorSub, role: "OWNER" })],
    });
  }

  get members(): BudgetMember[] {
    return this._members;
  }

  public assertCanWrite(sub: string): void {
    const member = this._members.find((m) => m.sub == sub);
    if (!member?.canWrite()) throw new BudgetWriteForbiddenError();
  }

  public assertIsOwner(sub: string): void {
    const member = this._members.find((m) => m.sub == sub);
    if (!member?.isOwner()) throw new BudgetNotOwnerError();
  }

  public hasMember(memberSub: string): boolean {
    return this._members.some((m) => m.sub == memberSub);
  }

  public addMember({ sub, role }: { sub: string; role: BudgetMemberRole }) {
    const duplicateMember = this._members.some((m) => m.sub == sub);
    if (duplicateMember) {
      throw new DuplicateBudgetMemberError();
    }
    this._members.push(new BudgetMember({ sub: sub, role: role }));
  }

  public addCategory({
    name,
    description,
  }: {
    name: string;
    description: string;
  }): Omit<Category, "update"> {
    const categoryExists = this.categories.some((c) => c.name == name);

    if (categoryExists) {
      throw new CategoryNameDuplicateError();
    }

    const category = Category.create({
      budgetId: this.id,
      name: name,
      description: description,
    });
    this.categories.push(category);
    return category;
  }

  public updateCategory({
    id,
    name,
    description,
  }: {
    id: string;
    name: string;
    description: string;
  }): Omit<Category, "update"> {
    if (name.length == 0) {
      throw new CategoryNameError();
    }
    const sameNameCategory = this.categories.some(
      (c) => c.name === name && c.id !== id,
    );

    if (sameNameCategory) {
      throw new CategoryNameDuplicateError();
    }

    const categoryToUpdate = this.categories.find((c) => c.id == id);

    if (!categoryToUpdate) {
      throw new CategoryNotRelatedError();
    }

    categoryToUpdate.update({
      name: name,
      description: description,
    });

    return categoryToUpdate;
  }

  findCategory(idOrName: string): Omit<Category, "update"> | null {
    return (
      this.categories.find((c) => c.id == idOrName || c.name == idOrName) ??
      null
    );
  }

  getCategories(): readonly Omit<Category, "update">[] {
    return this.categories;
  }
}
