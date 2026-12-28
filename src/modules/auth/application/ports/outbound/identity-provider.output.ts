export interface IdentityProviderOutput {
  accessToken: string;
  refreshToken?: string;
  user: {
    sub: string;
    name: string;
    email: string;
  };
}
