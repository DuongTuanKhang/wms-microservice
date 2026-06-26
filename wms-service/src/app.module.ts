import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './modules/product/product.module';
import { WarehouseModule } from './modules/warehouse/warehouse.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { ReceiptModule } from './modules/receipt/receipt.module';
import { OutboundModule } from './modules/outbound/outbound.module';
import { StockHistoryModule } from './modules/stock-history/stock-history.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123456',
      database: 'db_wms',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ProductModule,
    WarehouseModule,
    InventoryModule,
    ReceiptModule,
    OutboundModule,
    StockHistoryModule,
  ],
})
export class AppModule {}