import { type Request, type Response } from "express";
import type { RegisterCategoryPort } from "../../../../../application/ports/inbound/register-category.port.ts";

export class RegisterCategoryController {
  private readonly registerCategory: RegisterCategoryPort;
  constructor(registerCategory: RegisterCategoryPort) {
    this.registerCategory = registerCategory;
  }

  handle = async (req: Request<{ budgetId: string }>, res: Response) => {
    const categoryId = await this.registerCategory.execute({
      ...(req.body as { name: string; description: string }),
      budgetId: req.params.budgetId,
      memberSub: req.user!.sub,
    });
    res.status(201).send({
      categoryId: categoryId,
    });
  };
}
