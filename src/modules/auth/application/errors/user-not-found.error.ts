import { ApplicationError } from "../../../../shared/errors/application-error.ts";

export class UserNotFoundError extends ApplicationError {
  code: string = "USER_NOT_FOUND";
}
