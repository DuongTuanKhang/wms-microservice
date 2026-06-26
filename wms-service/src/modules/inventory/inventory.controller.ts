import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';

import { CreateInventoryDto } from './dto/create-inventory.dto';
import { InventoryService } from './inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly inventoryService: InventoryService,
  ) {}

  @Post()
  async createInventory(
    @Body() dto: CreateInventoryDto,
  ) {
    return this.inventoryService.createInventory(dto);
  }

  @Get()
  async getAllInventories() {
    return this.inventoryService.getAllInventories();
  }
}