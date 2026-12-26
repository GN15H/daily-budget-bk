import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { GetBudgetsHandler } from "./application/use-cases/get-budgets/get-budgets.handler.ts";
import { budgetsRepository } from "../../index.ts";
import { GetBudgetHandler } from "./application/use-cases/get-budget/get-budget.handler.ts";
import { RegisterCategoryHandler } from "./application/use-cases/register-category/register-category.handler.ts";

export const budgetsRouter = express.Router();

// middleware that is specific to this router
const timeLog = (req: Request, res: Response, next: NextFunction) => {
  console.log("Time: ", Date.now());
  next();
};
budgetsRouter.use(timeLog);

// define the home page route
budgetsRouter.get("/", (req: Request, res: Response) => {
  res.send("Birds home page");
});
// define the about route
budgetsRouter.get("/about", (req: Request, res: Response) => {
  res.send("About birds");
});

budgetsRouter.get("/budgets", async (req: Request, res: Response) => {
  const getBudgetsHandler = new GetBudgetsHandler(budgetsRepository);
  const data = await getBudgetsHandler.execute();
  res.send(data);
});

budgetsRouter.get(
  "/budgets/:budgetId",
  async (req: Request<{ budgetId: string }>, res: Response) => {
    const getBudgetHandler = new GetBudgetHandler(budgetsRepository);
    const data = await getBudgetHandler.execute({ id: req.params.budgetId });
    res.send(data);
  },
);

budgetsRouter.post("/category", async (req: Request, res: Response) => {
  const registerCategoryHandler = new RegisterCategoryHandler(
    budgetsRepository,
  );
  await registerCategoryHandler.execute(
    req.body as { name: string; description: string; budgetId: string },
  );
  res.status(201).send();
});
