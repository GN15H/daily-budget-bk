import type { User } from "../../../domain/entities/user.ts";

export interface IdentityVerifierPort {
  verify(token: string): Promise<User | null>;
}
