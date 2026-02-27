import { StatusCodes } from "http-status-codes";

export class AppException extends Error {
  public statusCode: number;
  public code: string;
  public errors: string | Record<string, string>;

  constructor(
    errors: string | Record<string, string>,
    statusCode = StatusCodes.INTERNAL_SERVER_ERROR,
    code = "toast"
  ) {
    super();

    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;

    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    console.error(`[${this.constructor.name}]`, {
      data: {},
      message: this.errors,
      code: this.code,
    });
  }
}
