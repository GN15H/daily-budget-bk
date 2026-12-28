import { type Request, type Response } from "express";
import type { UpdateCategoryPort } from "../../../../../application/ports/inbound/update-category.port.ts";

export class UpdateCategoryController {
  private readonly updateCategory: UpdateCategoryPort;
  constructor(updateCategory: UpdateCategoryPort) {
    this.updateCategory = updateCategory;
  }

  handle = async (
    req: Request<{ budgetId: string; categoryId: string }>,
    res: Response,
  ) => {
    await this.updateCategory.execute({
      id: req.params.categoryId,
      budgetId: req.params.budgetId,
      name: req.body.name,
      description: req.body.description,
      memberSub: req.user!.sub,
    });
    res.status(204).send();
  };
}
