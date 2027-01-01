import express, { type Express } from "express";
import swaggerUi from "swagger-ui-express";
import { pinoHttp } from "pino-http";
import { logger } from "./middlewares/logger.ts";
import { errorHandler } from "./middlewares/error-handler.ts";
import { swaggerSpec } from "./config/swagger.ts";
import { createAuthModule } from "./modules/auth/auth.module.ts";
import { createBudgetModule } from "./modules/budgets/budget.module.ts";

const app: Express = express();
const port = 3000;

app.use(pinoHttp({ logger }));
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

const auth = createAuthModule();
const budgets = createBudgetModule({
  guard: auth.guard,
  userReader: auth.userReader,
});

app.use("/auth", auth.router);
app.use("/daily-budget", budgets.router);
app.use(errorHandler);
