import type { Router } from "express";
import { requestBodyValidator } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/req-body-validator.ts";
import { LoginReqBodyDto } from "./schemas/login.dto.ts";
import type { AuthControllers } from "./controllers/controllers-list.ts";

export function registerAuthRoutes(
  authRouter: Router,
  controllers: AuthControllers,
) {
  authRouter.post(
    "/login",
    requestBodyValidator(LoginReqBodyDto),
    controllers.loginController.handle,
  );
}
