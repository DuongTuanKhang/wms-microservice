import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';

import { Inventory } from '../inventory/entities/inventory.entity';
import { Product } from '../product/entities/product.entity';
import { StockHistory } from '../stock-history/entities/stock-history.entity';
import { Warehouse } from '../warehouse/entities/warehouse.entity';
import { CreateOutboundDto } from './dto/create-outbound.dto';
import { OutboundItem } from './entities/outbound-item.entity';
import { Outbound } from './entities/outbound.entity';

@Injectable()
export class OutboundService {
  constructor(private readonly dataSource: DataSource) {}

  async createOutbound(dto: CreateOutboundDto): Promise<Outbound> {
    return this.dataSource.transaction(async (manager) => {
      const warehouse = await manager.findOneBy(Warehouse, {
        id: dto.warehouseId,
      });

      if (!warehouse) {
        throw new NotFoundException('Warehouse not found');
      }

      const outbound = await manager.save(Outbound, {
        outboundCode: dto.outboundCode,
        warehouse,
      });

      for (const item of dto.items) {
        const product = await manager.findOneBy(Product, {
          id: item.productId,
        });

        if (!product) {
          throw new NotFoundException('Product not found');
        }

        const inventory = await manager
          .createQueryBuilder(Inventory, 'inventory')
          .setLock('pessimistic_write')
          .leftJoinAndSelect('inventory.product', 'product')
          .leftJoinAndSelect('inventory.warehouse', 'warehouse')
          .where('product.id = :productId', {
            productId: product.id,
          })
          .andWhere('warehouse.id = :warehouseId', {
            warehouseId: warehouse.id,
          })
          .getOne();
        if (!inventory) {
          throw new NotFoundException('Inventory not found');
        }

        if (inventory.quantity < item.quantity) {
          throw new BadRequestException('Insufficient inventory');
        }

        await manager.save(OutboundItem, {
          outbound,
          product,
          quantity: item.quantity,
        });

        inventory.quantity -= item.quantity;

        await manager.save(Inventory, inventory);

        await manager.save(StockHistory, {
          product,
          warehouse,
          type: 'OUT',
          quantity: item.quantity,
          referenceCode: outbound.outboundCode,
        });
      }

      return outbound;
    });
  }
}
