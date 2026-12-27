import jwt from "jsonwebtoken";
import { IdentityProviderPort } from "../../../../application/ports/outbound/identity-provider.port.ts";
import { User } from "../../../../domain/entities/user.ts";

export class InMemoryIdentityProvider extends IdentityProviderPort {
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
    ];
    this.userHashes = [{ sub: "1", email: "nick@gmail.com", hash: "123" }];
  }
  async authenticate(
    email: string,
    password: string,
  ): Promise<{ accessToken: string; refreshToken?: string } | null> {
    const userSub =
      this.userHashes.find((u) => u.email == email && u.hash == password)
        ?.sub ?? null;
    if (userSub == null) return null;
    const user = this.users.find((u) => u.sub == userSub);
    if (!user) return null;

    const accessToken = jwt.sign(user, this.JWT_SECRET);
    return { accessToken: accessToken };
  }

  verify(token: string): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
}
