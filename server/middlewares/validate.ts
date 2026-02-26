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

    if (!valid) {
      const message = compiled.errors?.map((e) => e.message).join(", ");
      throw new ControllerException(message, StatusCodes.BAD_REQUEST);
    }

    await next();
  };
}
