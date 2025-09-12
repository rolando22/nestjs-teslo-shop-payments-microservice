import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

import { CreatePaymentSessionDto } from './dtos';

@Injectable()
export class PaymentsService {
  private readonly stripe: Stripe;

  constructor(private readonly configService: ConfigService) {
    this.stripe = new Stripe(this.configService.get<string>('stripeSecret')!);
  }

  async createPaymentSession(createPaymentSessionDto: CreatePaymentSessionDto) {
    const { items } = createPaymentSessionDto;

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
        metadata: {},
      },
      line_items: lineItems,
      mode: 'payment',
      success_url: 'http://localhost:3001/payments/success',
      cancel_url: 'http://localhost:3001/payments/cancel',
    });

    return session;
  }
}
