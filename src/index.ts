// import express, { type Express, type Request, type Response } from "express";
// import { budgetsRouter } from "./modules/budgets/budgets.module.ts";
//
// const app: Express = express();
// const port = 3000;
//
// app.get("/", (req: Request, res: Response) => {
//   res.send("Hello World!");
// });
//
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });
//
// app.use("/budgets", budgetsRouter);

import { RegisterCategoryHandler } from "./modules/budgets/application/use-cases/register-category/register-category.handler.ts";
import { RegisterExpenseHandler } from "./modules/budgets/application/use-cases/register-expense/register-expense.handler.ts";
import { RegisterMonthBudgetHandler } from "./modules/budgets/application/use-cases/register-month-budget/register-month-budget.handler.ts";
import { InMemoryBudgetRepositoryAdapter } from "./modules/budgets/infrastructure/adapters/output/in-memory-budget.repository.ts";
import { InMemoryExpenseRepositoryAdapter } from "./modules/budgets/infrastructure/adapters/output/in-memory-expense.repository.ts";
import { InMemoryMonthBudgetRepositoryAdapter } from "./modules/budgets/infrastructure/adapters/output/in-memory-month-budget.repository.ts";

//
const storage = new InMemoryBudgetRepositoryAdapter();
const monthStorage = new InMemoryMonthBudgetRepositoryAdapter();
const expenseStorage = new InMemoryExpenseRepositoryAdapter();
const registerCategoryHandler = new RegisterCategoryHandler(storage);
const registerExpenseHandler = new RegisterExpenseHandler(
  monthStorage,
  storage,
  expenseStorage,
);
const registerMonthBudgetHandler = new RegisterMonthBudgetHandler(monthStorage);

// monthStorage.printCategoryState();
// storage.printCategoryState();
//
// await registerCategoryHandler.execute({
//   name: "cates",
//   description: "descrinueva",
//   budgetId: "1",
// });
// storage.printCategoryState();

await registerExpenseHandler.execute({
  value: 3000,
  categoryId: "3",
  budgetId: "1",
  date: new Date("2026-12-01T09:00:00.000Z"),
  tag: "jiji",
});

// registerMonthBudgetHandler.execute({
//   budgetValue: 5000,
//   date: new Date("2026-12-01T06:00:00.000Z"),
//   budgetId: "1",
// });

console.log("------------------");
// storage.printCategoryState();
// monthStorage.printCategoryState();
expenseStorage.printState();
