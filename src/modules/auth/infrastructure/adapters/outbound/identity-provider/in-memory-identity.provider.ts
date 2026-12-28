import jwt from "jsonwebtoken";
import { IdentityProviderPort } from "../../../../application/ports/outbound/identity-provider.port.ts";
import { User } from "../../../../domain/entities/user.ts";
import type { IdentityVerifierPort } from "../../../../application/ports/outbound/identity-verifier.port.ts";
import type { IdentityProviderOutput } from "../../../../application/ports/outbound/identity-provider.output.ts";

export class InMemoryIdentityProvider
  extends IdentityProviderPort
  implements IdentityVerifierPort
{
  private readonly JWT_SECRET = "in-memory-super-secret";
  private users: User[];
  private userHashes: { sub: string; hash: string; email: string }[];
  constructor() {
    super();
    this.users = [
      new User({
        sub: "1",
        name: "nick",
        email: "nick@gmail.com",
      }),
      new User({
        sub: "2",
        name: "cocsote",
        email: "coc@gmail.com",
      }),
    ];
    this.userHashes = [
      { sub: "1", email: "nick@gmail.com", hash: "123" },
      { sub: "2", email: "coc@gmail.com", hash: "123" },
    ];
  }
  async authenticate(
    email: string,
    password: string,
  ): Promise<IdentityProviderOutput | null> {
    const userSub =
      this.userHashes.find((u) => u.email == email && u.hash == password)
        ?.sub ?? null;
    if (userSub == null) return null;
    const user = this.users.find((u) => u.sub == userSub);
    if (!user) return null;

    const accessToken = jwt.sign(
      { sub: user.sub, name: user.name, email: user.email },
      this.JWT_SECRET,
    );
    return {
      user: { sub: user.sub, name: user.name, email: user.email },
      accessToken: accessToken,
    };
  }

  async verify(token: string): Promise<User | null> {
    try {
      const payload = jwt.verify(token, this.JWT_SECRET) as User & {
        iat: number;
      };
      return new User({
        sub: payload.sub,
        name: payload.name,
        email: payload.email,
      });
    } catch {
      return null;
    }
  }
}
