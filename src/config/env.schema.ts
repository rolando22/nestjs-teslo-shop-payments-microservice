import * as Joi from 'joi';

export const envSchema = Joi.object({
  // APP
  // GENERAL
  PORT: Joi.number().required(),
  HOST: Joi.string().uri().required(),
  // STRIPE
  STRIPE_SECRET: Joi.string().required(),
  STRIPE_ENDPOINT_SECRET: Joi.string().required(),
  // NATS
  NATS_SERVERS: Joi.string()
    .required()
    .pattern(
      /^(nats:\/\/[^\s,]+)(,nats:\/\/[^\s,]+)*$/,
      'comma-separated nats URLs',
    )
    .required()
    .messages({
      'string.pattern.name':
        'NATS_SERVERS must be a comma-separated list of nats:// URLs',
      'any.required': 'NATS_SERVERS is required',
    }),
});
