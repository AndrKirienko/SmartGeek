import { validate } from "@server/middlewares/validate";
import {
  REQUEST_SOURCES,
  RequestSource,
} from "@utils/constants/requestSources";
import { USE } from "@server/decorators/use";

function createValidationDecorator(source: RequestSource) {
  return function (schema: object) {
    return USE(validate(schema, source));
  };
}

export const QUERY = createValidationDecorator(REQUEST_SOURCES.QUERY);
export const BODY = createValidationDecorator(REQUEST_SOURCES.BODY);
