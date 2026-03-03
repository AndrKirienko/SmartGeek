import { StatusCodes } from "http-status-codes";
import { AppException } from "@server/exceptions/AppException";

export class ControllerException extends AppException {
  constructor(
    errors: Record<string, string> | string,
    statusCode = StatusCodes.BAD_REQUEST,
    code: string
  ) {
    super(errors, statusCode, code);
  }
}
