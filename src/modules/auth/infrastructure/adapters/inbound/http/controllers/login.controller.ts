import type { Request, Response } from "express";
import type { LoginPort } from "../../../../../application/ports/inbound/login.port.ts";

export class LoginController {
  private readonly loginHandler: LoginPort;
  constructor(loginHandler: LoginPort) {
    this.loginHandler = loginHandler;
  }
  handle = async (req: Request, res: Response) => {
    const data = await this.loginHandler.execute(
      req.body as { email: string; password: string },
    );
    res.status(201).json(data);
  };
}
