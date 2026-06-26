import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';

import { CreateOutboundItemDto } from './create-outbound-item.dto';

export class CreateOutboundDto {
  @IsString()
  @IsNotEmpty()
  outboundCode!: string;

  @IsInt()
  @IsPositive()
  warehouseId!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({
    each: true,
  })
  @Type(() => CreateOutboundItemDto)
  items!: CreateOutboundItemDto[];
}