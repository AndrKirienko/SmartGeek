import { AppException } from "./AppException";

export class ControllerException extends AppException {
  constructor(
    message: string,
    statusCode = 400,
    code = "CONTROLLER_ERROR",
    details?: unknown
  ) {
    super(message, statusCode, code, details);
  }
}
