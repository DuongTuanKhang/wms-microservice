import { IsInt, IsPositive } from 'class-validator';

export class CreateReceiptItemDto {
  @IsInt()
  @IsPositive()
  productId!: number;

  @IsInt()
  @IsPositive()
  quantity!: number;
}