import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';

import { Inventory } from '../inventory/entities/inventory.entity';
import { Product } from '../product/entities/product.entity';
import { StockHistory } from '../stock-history/entities/stock-history.entity';
import { Warehouse } from '../warehouse/entities/warehouse.entity';
import { CreateReceiptDto } from './dto/create-receipt.dto';
import { ReceiptItem } from './entities/receipt-item.entity';
import { Receipt } from './entities/receipt.entity';

@Injectable()
export class ReceiptService {
  constructor(
    private readonly dataSource: DataSource,
  ) {}

  async createReceipt(dto: CreateReceiptDto): Promise<Receipt> {
    return this.dataSource.transaction(
      async (manager) => {
        const warehouse = await manager.findOneBy(
          Warehouse,
          {
            id: dto.warehouseId,
          },
        );

        if (!warehouse) {
          throw new NotFoundException('Warehouse not found');
        }

        const receipt = await manager.save(
          Receipt,
          {
            receiptCode: dto.receiptCode,
            warehouse,
          },
        );

        for (const item of dto.items) {
          const product = await manager.findOneBy(
            Product,
            {
              id: item.productId,
            },
          );

          if (!product) {
            throw new NotFoundException('Product not found');
          }

          await manager.save(
            ReceiptItem,
            {
              receipt,
              product,
              quantity: item.quantity,
            },
          );

          const inventory = await manager.findOne(
            Inventory,
            {
              where: {
                product: {
                  id: product.id,
                },
                warehouse: {
                  id: warehouse.id,
                },
              },
              relations: {
                product: true,
                warehouse: true,
              },
            },
          );

          if (inventory) {
            inventory.quantity += item.quantity;

            await manager.save(
              Inventory,
              inventory,
            );
          } else {
            await manager.save(
              Inventory,
              {
                product,
                warehouse,
                quantity: item.quantity,
                reservedQuantity: 0,
              },
            );
          }

          await manager.save(
            StockHistory,
            {
              product,
              warehouse,
              type: 'IN',
              quantity: item.quantity,
              referenceCode: receipt.receiptCode,
            },
          );
        }

        return receipt;
      },
    );
  }
}