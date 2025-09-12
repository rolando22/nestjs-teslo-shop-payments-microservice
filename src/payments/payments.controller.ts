import { Controller, Get, Post } from '@nestjs/common';

import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('success')
  success() {
    return {
      ok: true,
      message: 'Payment successfully',
    };
  }

  @Get('cancel')
  cancel() {
    return {
      ok: false,
      message: 'Payment cancelled',
    };
  }

  @Post('create-payment-session')
  createPaymentSession() {
    return 'createPaymentSession';
  }

  @Post('stripe/webhook')
  stripeWebhook() {
    return 'stripeWebhook';
  }
}
