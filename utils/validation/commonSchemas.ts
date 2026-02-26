export const idQuerySchema = {
  type: "object",
  required: ["id"],
  additionalProperties: false,
  properties: {
    id: {
      type: "integer",
      minimum: 1,
      errorMessage: {
        type: "Id must be a number",
        minimum: "Id must be greater than 0",
      },
    },
  },
  errorMessage: {
    required: {
      id: "Id is required",
    },
    additionalProperties: "Only id is allowed",
  },
};
