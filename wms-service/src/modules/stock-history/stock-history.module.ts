import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StockHistory } from './entities/stock-history.entity';
import { StockHistoryController } from './stock-history.controller';
import { StockHistoryService } from './stock-history.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StockHistory,
    ]),
  ],
  controllers: [StockHistoryController],
  providers: [StockHistoryService],
  exports: [StockHistoryService],
})
export class StockHistoryModule {}