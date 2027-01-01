import express from "express";
import { LoginHandler } from "./application/use-cases/login/login.handler.ts";
import type { AuthControllers } from "./infrastructure/adapters/inbound/http/controllers/controllers-list.ts";
import { LoginController } from "./infrastructure/adapters/inbound/http/controllers/login.controller.ts";
import { InMemoryIdentityProvider } from "./infrastructure/adapters/outbound/identity-provider/in-memory-identity.provider.ts";
import { applicationErrorHandler } from "../../shared/infrastructure/adapters/inbound/http/middleware/error-handler.ts";
import { authStatusByCode } from "./infrastructure/adapters/inbound/http/error-map.ts";
import { registerAuthRoutes } from "./infrastructure/adapters/inbound/http/routes.ts";
import { authGuard } from "./infrastructure/adapters/inbound/http/middleware/auth-guard.ts";

export function createAuthModule() {
  const router = express.Router();
  const identityProvider = new InMemoryIdentityProvider();

  const handlers = {
    loginHandler: new LoginHandler(identityProvider),
  };

  const controllers: AuthControllers = {
    loginController: new LoginController(handlers.loginHandler),
  };

  registerAuthRoutes(router, controllers);
  router.use(applicationErrorHandler(authStatusByCode));
  return {
    router,
    guard: authGuard(identityProvider),
    userReader: identityProvider,
  };
}
