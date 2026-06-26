import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  IsPositive,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { CreateReceiptItemDto } from './create-receipt-item.dto';

export class CreateReceiptDto {
  @IsString()
  @IsNotEmpty()
  receiptCode!: string;

  @IsInt()
  @IsPositive()
  warehouseId!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({
    each: true,
  })
  @Type(() => CreateReceiptItemDto)
  items!: CreateReceiptItemDto[];
}