import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class UserNotFoundError extends ApplicationError {
  code: string = "AUTH_FAILED";
  constructor() {
    super("Authentication failed");
  }
}
