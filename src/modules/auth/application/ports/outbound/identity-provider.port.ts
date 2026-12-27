export abstract class IdentityProviderPort {
  abstract authenticate(
    email: string,
    password: string,
  ): Promise<{ accessToken: string; refreshToken?: string } | null>;
  abstract verify(token: string): Promise<boolean>;
}
