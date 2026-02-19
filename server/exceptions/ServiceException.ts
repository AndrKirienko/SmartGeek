import { AppException } from "./AppException";

export class ServiceException extends AppException {
  constructor(
    message: string,
    statusCode = 400,
    code = "SERVICE_ERROR",
    details?: unknown
  ) {
    super(message, statusCode, code, details);
  }
}
