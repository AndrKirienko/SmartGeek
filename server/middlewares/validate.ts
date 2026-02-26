import Ajv from "ajv";
import addFormats from "ajv-formats";
import ajvErrors from "ajv-errors";
import { StatusCodes } from "http-status-codes";
import { ControllerException } from "@server/exceptions/ControllerException";
import { RequestSource } from "@utils/constants/requestSources";

const ajv = new Ajv({
  allErrors: true,
  removeAdditional: true,
  coerceTypes: true,
});

addFormats(ajv);
ajvErrors(ajv);

export function validate(schema: object, source: RequestSource) {
  const compiled = ajv.compile(schema);

  return async (req: any, _res: any, next: () => Promise<void>) => {
    const data = req[source];
    const valid = compiled(data);

    if (!valid && compiled.errors) {
      const fieldErrors = compiled.errors.reduce<Record<string, string>>(
        (acc, err) => {
          const key = err.instancePath.replace(/^\//, "");

          if (key) {
            acc[key] = err.message || "Invalid value";
          } else if (
            err.keyword === "required" &&
            err.params?.missingProperty
          ) {
            acc[err.params.missingProperty] = err.message || "Required field";
          }

          return acc;
        },
        {}
      );

      throw new ControllerException(
        "Validation error",
        StatusCodes.BAD_REQUEST,
        "validation_error",
        fieldErrors
      );
    }

    await next();
  };
}
