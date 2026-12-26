import type { RegisterCategoryPort } from "../../../../../application/ports/input/register-category.port.ts";
import { type Request, type Response } from "express";

export class RegisterCategoryController {
  private readonly registerCategory: RegisterCategoryPort;
  constructor(registerCategory: RegisterCategoryPort) {
    this.registerCategory = registerCategory;
  }

  handle = async (req: Request, res: Response) => {
    await this.registerCategory.execute(
      req.body as { name: string; description: string; budgetId: string },
    );
    res.status(201).send();
  };
}
