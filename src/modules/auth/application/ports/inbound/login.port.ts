import type { LoginInput } from "../../use-cases/login.input.ts";
import type { LoginOutput } from "../../use-cases/login.output.ts";

export abstract class LoginPort {
  abstract execute(input: LoginInput): Promise<LoginOutput>;
}
