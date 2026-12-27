import express from "express";
import type { Request, Response } from "express";
import { requestBodyValidator } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/req-body-validator.ts";
import { LoginReqBodyDto } from "./schemas/login.dto.ts";
import { controllers } from "../../../../auth.module.ts";
import { authStatusByCode } from "./error-map.ts";
import { applicationErrorHandler } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/error-handler.ts";
import { InMemoryIdentityProvider } from "../../outbound/identity-provider/in-memory-identity.provider.ts";

export const authRouter = express.Router();
const a = new InMemoryIdentityProvider();

authRouter.post("/", async (req: Request, res: Response) => {
  await a.verify(req.body.token);
  res.send(201);
});

authRouter.post(
  "/login",
  requestBodyValidator(LoginReqBodyDto),
  controllers.loginController.handle,
);

authRouter.use(applicationErrorHandler(authStatusByCode));
