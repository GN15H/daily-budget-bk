import type { IdentityProviderOutput } from "./identity-provider.output.ts";

export abstract class IdentityProviderPort {
  abstract authenticate(
    email: string,
    password: string,
  ): Promise<IdentityProviderOutput | null>;
}
