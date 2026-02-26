import { StatusCodes } from "http-status-codes";

export class AppException extends Error {
  public statusCode: number;
  public code: string;
  public data?: unknown;

  constructor(
    message: string,
    statusCode = StatusCodes.INTERNAL_SERVER_ERROR,
    code = "toast",
    data?: unknown
  ) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;
    this.data = data;

    Object.defineProperty(this, "message", {
      enumerable: true,
      value: message,
    });

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    console.error(`[${this.constructor.name}]`, {
      data: this.data,
      message: this.message,
      code: this.code,
    });
  }
}
