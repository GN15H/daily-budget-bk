import { type Request, type Response } from "express";
import type { AddBudgetMemberPort } from "../../../../../application/ports/inbound/add-budget-member.port.ts";

export class AddBudgetMemberController {
  private readonly addBudgetMember: AddBudgetMemberPort;
  constructor(addBudgetMember: AddBudgetMemberPort) {
    this.addBudgetMember = addBudgetMember;
  }

  handle = async (req: Request<{ budgetId: string }>, res: Response) => {
    await this.addBudgetMember.execute({
      memberSub: req.user!.sub,
      newMemberSub: req.body.newMemberSub,
      newMemberRole: req.body.newMemberRole,
      budgetId: req.params.budgetId,
    });
    res.status(201).send();
  };
}
