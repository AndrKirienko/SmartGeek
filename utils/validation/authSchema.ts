export const registerSchema = {
  type: "object",
  required: ["first_name", "last_name", "email"],
	//! TODO Remove this line after test
	//required: ["first_name", "last_name", "email", "password"],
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
    first_name: {
      type: "string",
      minLength: 1,
      errorMessage: {
        type: "First name must be a string",
        minLength: "First name cannot be empty",
      },
    },
    last_name: {
      type: "string",
      minLength: 1,
      errorMessage: {
        type: "Last name must be a string",
        minLength: "Last name cannot be empty",
      },
    },
    email: {
      type: "string",
      format: "email",
      errorMessage: {
        format: "Email must be a valid email address (e.g. user@example.com)",
      },
    },
    password: {
      type: "string",
      minLength: 6,
      errorMessage: {
        minLength: "Password must be at least 6 characters long",
      },
    },
  },
  errorMessage: {
    required: {
      first_name: "First name is required",
      last_name: "Last name is required",
      email: "Email is required",
      password: "Password is required",
    },
    additionalProperties: "Unknown fields are not allowed",
  },
};

export const loginSchema = {
  type: "object",
  required: ["email", "password"],
  additionalProperties: false,
  properties: {
    email: {
      type: "string",
      format: "email",
      errorMessage: {
        format: "Email must be a valid email address (e.g. user@example.com)",
      },
    },
    password: {
      type: "string",
      minLength: 6,
      errorMessage: {
        minLength: "Password must be at least 6 characters long",
      },
    },
  },
  errorMessage: {
    required: {
      email: "Email is required",
      password: "Password is required",
    },
  },
};
