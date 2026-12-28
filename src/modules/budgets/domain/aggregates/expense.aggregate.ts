import { ExpenseCategoryIdError } from "../errors/expense-category-id.error.ts";
import { ExpenseDateError } from "../errors/expense-date.error.ts";
import { ExpenseTagError } from "../errors/expense-tag.error.ts";
import { ExpenseValueError } from "../errors/expense-value.error.ts";
import { YearMonth } from "../value-objects/year-month.ts";
import type { MonthBudgetAggregate } from "./month-budget.aggregate.ts";

export interface ExpenseAggregateProps {
  id: string;
  categoryId: string;
  monthBudgetId: string;
  tag: string;
  value: number;
  date: Date;
}

export class ExpenseAggregate {
  public readonly id: string;
  public readonly monthBudgetId: string;
  private _categoryId: string;
  private _tag: string;
  private _value: number;
  public readonly date: Date;

  constructor({
    id,
    categoryId,
    tag,
    value,
    date,
    monthBudgetId,
  }: ExpenseAggregateProps) {
    this.id = id;
    this._tag = tag;
    this._categoryId = categoryId;
    this._value = value;
    this.date = date;
    this.monthBudgetId = monthBudgetId;
  }

  get categoryId(): string {
    return this._categoryId;
  }

  get tag(): string {
    return this._tag;
  }

  get value(): number {
    return this._value;
  }

  static create({
    value,
    date,
    tag,
    categoryId,
    monthBudget,
  }: {
    value: number;
    date: Date;
    categoryId: string;
    tag: string;
    monthBudget: MonthBudgetAggregate;
  }): ExpenseAggregate {
    if (
      !monthBudget.yearMonth.equals(YearMonth.fromDate(date)) ||
      date > new Date()
    ) {
      throw new ExpenseDateError();
    }
    if (tag.length == 0) {
      throw new ExpenseTagError();
    }
    if (ExpenseAggregate.validateValue(value)) {
      throw new ExpenseValueError();
    }
    if (categoryId.length == 0) {
      throw new ExpenseCategoryIdError();
    }

    return new ExpenseAggregate({
      id: crypto.randomUUID(),
      categoryId: categoryId,
      value: value,
      date: date,
      tag: tag,
      monthBudgetId: monthBudget.id,
    });
  }

  static validateValue(value: number): boolean {
    return value < 0 || Number.isNaN(value) || !Number.isFinite(value);
  }

  update({
    tag,
    value,
    categoryId,
  }: {
    tag: string;
    value: number;
    categoryId: string;
  }) {
    if (tag.length == 0) {
      throw new ExpenseTagError();
    }
    if (ExpenseAggregate.validateValue(value)) {
      throw new ExpenseValueError();
    }
    if (categoryId.length == 0) {
      throw new ExpenseCategoryIdError();
    }
    this._tag = tag;
    this._value = value;
    this._categoryId = categoryId;
  }
}
