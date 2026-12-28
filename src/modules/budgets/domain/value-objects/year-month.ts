import { InvalidYearMonthError } from "../errors/invalid-year-month.error.ts";

export class YearMonth {
  private readonly _year: number;
  private readonly _month: number;

  private constructor(year: number, month: number) {
    this._year = year;
    this._month = month;
  }

  static create(year: number, month: number): YearMonth {
    if (
      !Number.isInteger(year) ||
      !Number.isInteger(month) ||
      Number.isNaN(year) ||
      Number.isNaN(month) ||
      year < 0 ||
      month <= 0 ||
      month > 12
    ) {
      throw new InvalidYearMonthError();
    }
    return new YearMonth(year, month);
  }

  static fromDate(date: Date): YearMonth {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    return new YearMonth(year, month);
  }

  get year(): number {
    return this._year;
  }
  get month(): number {
    return this._month;
  }

  equals(yearMonth: YearMonth): boolean {
    return this._year == yearMonth.year && this.month == yearMonth.month;
  }
  greaterOrEqual(yearMonth: YearMonth): boolean {
    return (
      this.equals(yearMonth) ||
      this._year > yearMonth.year ||
      (this._year == yearMonth.year && this._month > yearMonth._month)
    );
  }
  lessThan(yearMonth: YearMonth): boolean {
    return (
      this.year < yearMonth.year ||
      (this.year == yearMonth.year && this._month < yearMonth.month)
    );
  }
}
