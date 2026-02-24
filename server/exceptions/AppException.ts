import { StatusCodes } from "http-status-codes";

export class AppException extends Error {
  public statusCode: number;
  public code: string;

  constructor(
    message: string,
    statusCode = StatusCodes.INTERNAL_SERVER_ERROR,
    code = "toast"
  ) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this);

    console.error(`[${this.constructor.name}]`, {
      message: this.message,
      statusCode: this.statusCode,
      code: this.code,
    });
  }
}
