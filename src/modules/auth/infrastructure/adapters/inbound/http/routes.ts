import type { Request, Response, Router } from "express";
import { requestBodyValidator } from "../../../../../../shared/infrastructure/adapters/inbound/http/middleware/req-body-validator.ts";
import { LoginReqBodyDto } from "./schemas/login.dto.ts";
import { InMemoryIdentityProvider } from "../../outbound/identity-provider/in-memory-identity.provider.ts";
import type { AuthControllers } from "./controllers/controllers-list.ts";

export function registerAuthRoutes(
  authRouter: Router,
  controllers: AuthControllers,
) {
  const identityProvider = new InMemoryIdentityProvider();

  authRouter.post("/", async (req: Request, res: Response) => {
    await identityProvider.verify(req.body.token);
    res.send(201);
  });

  authRouter.post(
    "/login",
    requestBodyValidator(LoginReqBodyDto),
    controllers.loginController.handle,
  );
}
