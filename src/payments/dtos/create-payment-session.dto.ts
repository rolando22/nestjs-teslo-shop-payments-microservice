import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';

import { CreatePaymentSessionItemDto } from './create-payment-session-item.dto';

export class CreatePaymentSessionDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreatePaymentSessionItemDto)
  items: CreatePaymentSessionItemDto[];
}
