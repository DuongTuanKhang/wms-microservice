import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Product } from '../../product/entities/product.entity';
import { Warehouse } from '../../warehouse/entities/warehouse.entity';

@Entity('stock_histories')
export class StockHistory {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(
    () => Product,
    {
      nullable: false,
    },
  )
  @JoinColumn({
    name: 'product_id',
  })
  product!: Product;

  @ManyToOne(
    () => Warehouse,
    {
      nullable: false,
    },
  )
  @JoinColumn({
    name: 'warehouse_id',
  })
  warehouse!: Warehouse;

  @Column()
  type!: string;

  @Column()
  quantity!: number;

  @Column()
  referenceCode!: string;

  @CreateDateColumn()
  createdAt!: Date;
}