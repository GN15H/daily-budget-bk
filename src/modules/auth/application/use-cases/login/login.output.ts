import type { User } from "../../../domain/entities/user.ts";

export interface LoginOutput {
  accessToken: string;
  refreshToken?: string;
  user: User;
}
