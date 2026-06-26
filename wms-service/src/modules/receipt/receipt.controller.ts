import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import { ReceiptService } from './receipt.service';
import { CreateReceiptDto } from './dto/create-receipt.dto';

@Controller('receipt')
export class ReceiptController {
  constructor(
    private readonly receiptService: ReceiptService,
  ) {}

  @Post()
  async createReceipt(
    @Body() dto: CreateReceiptDto,
  ) {
    return this.receiptService.createReceipt(
      dto,
    );
  }
}
