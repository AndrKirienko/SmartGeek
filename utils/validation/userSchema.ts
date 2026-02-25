export const saveUserSchema = {
  type: "object",
  required: ["first_name", "last_name", "email"],
  additionalProperties: false,
  properties: {
    id: {
      type: "integer",
      minimum: 1,
    },
    first_name: {
      type: "string",
      minLength: 1,
    },
    last_name: {
      type: "string",
      minLength: 1,
    },
    email: {
      type: "string",
      format: "email",
    },
  },
};
