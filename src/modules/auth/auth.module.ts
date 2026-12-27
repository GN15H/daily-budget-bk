import { LoginHandler } from "./application/use-cases/login/login.handler.ts";
import type { AuthControllers } from "./infrastructure/adapters/inbound/http/controllers/controllers-list.ts";
import { LoginController } from "./infrastructure/adapters/inbound/http/controllers/login.controller.ts";
import { InMemoryIdentityProvider } from "./infrastructure/adapters/outbound/identity-provider/in-memory-identity.provider.ts";

const identityProvider = new InMemoryIdentityProvider();

const handlers = {
  loginHandler: new LoginHandler(identityProvider),
};

export const controllers: AuthControllers = {
  loginController: new LoginController(handlers.loginHandler),
};
