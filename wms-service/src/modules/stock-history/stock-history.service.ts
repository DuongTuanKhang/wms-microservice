import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { StockHistory } from './entities/stock-history.entity';
import { Product } from '../product/entities/product.entity';
import { Warehouse } from '../warehouse/entities/warehouse.entity';

@Injectable()
export class StockHistoryService {
  constructor(
    @InjectRepository(StockHistory)
    private readonly stockHistoryRepository:
      Repository<StockHistory>,
  ) {}

  async createHistory(
    product: Product,
    warehouse: Warehouse,
    type: string,
    quantity: number,
    referenceCode: string,
  ): Promise<void> {
    await this.stockHistoryRepository.save({
      product,
      warehouse,
      type,
      quantity,
      referenceCode,
    });
  }
  async getAllHistory(): Promise<StockHistory[]> {
  return this.stockHistoryRepository.find({
    relations: {
      product: true,
      warehouse: true,
    },
    order: {
      createdAt: 'DESC',
    },
  });
}
}