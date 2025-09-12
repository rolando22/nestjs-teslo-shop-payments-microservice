export const envConfiguration = () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  stripeSecret: process.env.STRIPE_SECRET || '',
});
