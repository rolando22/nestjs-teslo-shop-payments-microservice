export const envConfiguration = () => ({
  // APP
  // GENERAL
  port: parseInt(process.env.PORT || '3000', 10),
  host: process.env.HOST || '',
  // STRIPE
  stripeSecret: process.env.STRIPE_SECRET || '',
  stripeEndpointSecret: process.env.STRIPE_ENDPOINT_SECRET || '',
  // NATS
  natsServers: (process.env.NATS_SERVERS || '').split(','),
});
