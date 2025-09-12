import { IsNumber, IsPositive, IsString } from 'class-validator';

export class CreatePaymentSessionItemDto {
  @IsString()
  name: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsNumber()
  @IsPositive()
  quantity: number;
}
