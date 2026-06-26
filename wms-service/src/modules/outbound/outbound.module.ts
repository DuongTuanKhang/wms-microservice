import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Inventory } from '../inventory/entities/inventory.entity';
import { Product } from '../product/entities/product.entity';
import { StockHistoryModule } from '../stock-history/stock-history.module';
import { Warehouse } from '../warehouse/entities/warehouse.entity';
import { OutboundItem } from './entities/outbound-item.entity';
import { Outbound } from './entities/outbound.entity';
import { OutboundController } from './outbound.controller';
import { OutboundService } from './outbound.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Outbound,
      OutboundItem,
      Product,
      Warehouse,
      Inventory,
    ]),
    StockHistoryModule,
  ],
  controllers: [OutboundController],
  providers: [OutboundService],
})
export class OutboundModule {}