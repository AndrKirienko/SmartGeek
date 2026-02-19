export class AppException extends Error {
  public statusCode: number;
  public code: string;
  public details?: unknown;

  constructor(
    message: string,
    statusCode = 500,
    code = "INTERNAL_ERROR",
    details?: unknown
  ) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;
    this.details = details;

    // Object.setPrototypeOf(this, new.target.prototype);
    // Error.captureStackTrace(this);
    // {
    //   "statusCode": 402,
    //   "code": "CONTROLLER_ERROR"
    // }

    //*******************************/

    Object.defineProperty(this, "message", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: message,
    });

    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    // {
    //   "message": "Invalid data",
    //   "statusCode": 402,
    //   "code": "CONTROLLER_ERROR"
    // }
  }
}
