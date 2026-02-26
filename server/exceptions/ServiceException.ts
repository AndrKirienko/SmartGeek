import { StatusCodes } from "http-status-codes";
import { AppException } from "@server/exceptions/AppException";

export class ServiceException extends AppException {
  constructor(
    message: string,
    statusCode = StatusCodes.BAD_REQUEST,
    code: string,
    data?: unknown
  ) {
    super(message, statusCode, code, data);
  }
}
