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

const validators = new WeakMap<object, ReturnType<typeof ajv.compile>>();

export function validate(schema: object, source: RequestSource) {
  let compiled = validators.get(schema);

  if (!compiled) {
    compiled = ajv.compile(schema);
    validators.set(schema, compiled);
  }

  return async (req: any, _res: any, next: () => Promise<void>) => {
    const data = req[source];

    const valid = compiled!(data);

    if (!valid && compiled!.errors) {
      const fieldErrors: Record<string, string> = {};

      for (const err of compiled!.errors) {
        const key = err.instancePath.replace(/^\//, "");
        if (key) {
          fieldErrors[key] = err.message || "Invalid value";
        } else if (err.keyword === "required" && err.params?.missingProperty) {
          fieldErrors[err.params.missingProperty] =
            err.message || "Required field";
        }
      }

      throw new ControllerException(
        fieldErrors,
        StatusCodes.BAD_REQUEST,
        "validation_error"
      );
    }

    await next();
  };
}
