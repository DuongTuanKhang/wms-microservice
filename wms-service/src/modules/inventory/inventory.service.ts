import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from '../product/entities/product.entity';
import { Warehouse } from '../warehouse/entities/warehouse.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { Inventory } from './entities/inventory.entity';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private readonly inventoryRepository: Repository<Inventory>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    @InjectRepository(Warehouse)
    private readonly warehouseRepository: Repository<Warehouse>,
  ) {}

  async createInventory(
    dto: CreateInventoryDto,
  ): Promise<Inventory> {
    const product = await this.productRepository.findOneBy({
      id: dto.productId,
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const warehouse = await this.warehouseRepository.findOneBy({
      id: dto.warehouseId,
    });

    if (!warehouse) {
      throw new NotFoundException('Warehouse not found');
    }

    const inventory = this.inventoryRepository.create({
      product,
      warehouse,
      quantity: dto.quantity,
      reservedQuantity: 0,
    });

    return this.inventoryRepository.save(inventory);
  }

  async getAllInventories(): Promise<Inventory[]> {
    return this.inventoryRepository.find({
      relations: {
        product: true,
        warehouse: true,
      },
      order: {
        id: 'ASC',
      },
    });
  }
}