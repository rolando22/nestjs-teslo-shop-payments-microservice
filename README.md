<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Stripe CLI

```
docker run --rm -it -e STRIPE_API_KEY=${STRIPE_SECRET} stripe/stripe-cli listen --forward-to http://host.docker.internal:${PORT}/payments/stripe/webhook
```
