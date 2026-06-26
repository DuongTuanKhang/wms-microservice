import { Body, Controller, Post } from '@nestjs/common';

import { CreateOutboundDto } from './dto/create-outbound.dto';
import { OutboundService } from './outbound.service';

@Controller('outbound')
export class OutboundController {
  constructor(private readonly outboundService: OutboundService) {}

  @Post()
  async createOutbound(@Body() dto: CreateOutboundDto) {

    return this.outboundService.createOutbound(dto);
  }
}
