import * as Joi from 'joi';

export const envSchema = Joi.object({
  // APP
  // GENERAL
  PORT: Joi.number().required(),
  HOST: Joi.string().uri().required(),
  // STRIPE
  STRIPE_SECRET: Joi.string().required(),
  STRIPE_ENDPOINT_SECRET: Joi.string().required(),
});
