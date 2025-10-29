import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import Stripe from 'stripe';

import { CreatePaymentSessionDto } from './dtos';

@Injectable()
export class PaymentsService {
  private readonly stripe: Stripe;
  private readonly host: string;
  private readonly stripeEndpointSecret: string;

  constructor(private readonly configService: ConfigService) {
    this.stripe = new Stripe(this.configService.get<string>('stripeSecret')!);
    this.host = this.configService.get<string>('host')!;
    this.stripeEndpointSecret = this.configService.get<string>(
      'stripeEndpointSecret',
    )!;
  }

  async createPaymentSession(createPaymentSessionDto: CreatePaymentSessionDto) {
    const { orderId, items } = createPaymentSessionDto;

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map(
      (item) => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
          },
          unit_amount: Math.round(item.price * 100), // 20 USD = 2000 / 100 = 20.00
        },
        quantity: item.quantity,
      }),
    );

    const session = await this.stripe.checkout.sessions.create({
      payment_intent_data: {
        metadata: {
          orderId,
        },
      },
      line_items: lineItems,
      mode: 'payment',
      success_url: `${this.host}/payments/success`,
      cancel_url: `${this.host}/payments/cancel`,
    });

    return session;
  }

  stripeWebhook(req: Request, res: Response) {
    const sig = req.headers['stripe-signature']!;

    let event: Stripe.Event;
    const endpointSecret = this.stripeEndpointSecret;

    try {
      event = this.stripe.webhooks.constructEvent(
        req['rawBody'],
        sig,
        endpointSecret,
      );
    } catch (err) {
      const error = err as Error;
      res.status(400).send(`Webhook Error: ${error.message}`);
      return;
    }

    switch (event.type) {
      case 'charge.succeeded': {
        const chargeSucceeded = event.data.object;
        console.log({
          metadata: chargeSucceeded.metadata,
          orderId: chargeSucceeded.metadata.orderId,
        });
        break;
      }

      default:
        console.log(`Event ${event.type} not handled.`);
        break;
    }

    return res.status(200).json({ sig });
  }
}
