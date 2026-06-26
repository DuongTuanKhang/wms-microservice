import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Warehouse } from './entities/warehouse.entity';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';

@Injectable()
export class WarehouseService {
  constructor(
    @InjectRepository(Warehouse)
    private readonly warehouseRepository: Repository<Warehouse>,
  ) {}

  async createWarehouse(
    createWarehouseDto: CreateWarehouseDto,
  ): Promise<Warehouse> {
    const warehouse = this.warehouseRepository.create({
      code: createWarehouseDto.code,
      name: createWarehouseDto.name,
      address: createWarehouseDto.address,
    });

    return this.warehouseRepository.save(warehouse);
  }

  async getAllWarehouses(): Promise<Warehouse[]> {
    return this.warehouseRepository.find({
      order: {
        id: 'ASC',
      },
    });
  }
}
