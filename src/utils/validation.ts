import Joi from "joi";

const SIGN_UP = Joi.object({
  name: Joi.string().max(30).required().messages({
    "string.base": "Name should be a string",
    "string.min": "Name should have a minimum length of 3",
    "string.max": "Name should have a maximum length of 30",
    "any.required": "Name is required",
  }),

  surname: Joi.string().max(30).required().messages({
    "string.base": "Surname should be a string",
    "string.min": "Surname should have a minimum length of 3",
    "string.max": "Surname should have a maximum length of 30",
    "any.required": "Surname is required",
  }),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.base": "Email should be a string",
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
    }),

  phoneNumber: Joi.string()
    .pattern(/^[0-9]+$/)
    .min(9)
    .max(15)
    .required()
    .messages({
      "string.base": "Phone number should be a string",
      "string.pattern.base": "Phone number should only contain numbers",
      "string.min": "Phone number should have a minimum length of 10",
      "string.max": "Phone number should have a maximum length of 15",
      "any.required": "Phone number is required",
    }),

  password: Joi.string().min(6).max(20).required().messages({
    "string.base": "Password should be a string",
    "string.min": "Password should have a minimum length of 6",
    "string.max": "Password should have a maximum length of 20",
    "any.required": "Password is required",
  }),
});

const SIGN_IN = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.base": "Email should be a string",
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
    }),

  password: Joi.string().min(6).max(20).required().messages({
    "string.base": "Password should be a string",
    "string.min": "Password should have a minimum length of 6",
    "string.max": "Password should have a maximum length of 20",
    "any.required": "Password is required",
  }),
});

export const VALIDATION = {
  SIGN_UP,
  SIGN_IN,
};
