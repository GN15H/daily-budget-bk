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
import { InMemoryBudgetRepositoryAdapter } from "./modules/budgets/infrastructure/adapters/output/in-memory-budget.repository.ts";

//
const storage = new InMemoryBudgetRepositoryAdapter();
storage.printState();

const handler = new RegisterCategoryHandler(storage);
await handler.execute({
  name: "cate",
  description: "descrinueva",
  budgetId: "1",
});
storage.printState();
