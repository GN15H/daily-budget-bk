import { UserNotFoundError } from "../../errors/auth-failed.error.ts";
import { LoginPort } from "../../ports/inbound/login.port.ts";
import type { IdentityProviderPort } from "../../ports/outbound/identity-provider.port.ts";
import type { LoginInput } from "./login.input.ts";
import type { LoginOutput } from "./login.output.ts";

export class LoginHandler extends LoginPort {
  private readonly identityProvider: IdentityProviderPort;
  constructor(identityProvider: IdentityProviderPort) {
    super();
    this.identityProvider = identityProvider;
  }
  async execute(input: LoginInput): Promise<LoginOutput> {
    const payload = await this.identityProvider.authenticate(
      input.email,
      input.password,
    );
    if (payload == null) {
      throw new UserNotFoundError();
    }
    return {
      ...payload,
      user: {
        sub: payload.user.sub,
        name: payload.user.name,
        email: payload.user.email,
      },
    };
  }
}
