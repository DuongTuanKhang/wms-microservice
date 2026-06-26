import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Product } from '../../product/entities/product.entity';
import { Warehouse } from '../../warehouse/entities/warehouse.entity';

@Entity('inventories')
export class Inventory {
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

  @Column({
    default: 0,
  })
  quantity!: number;

  @Column({
    default: 0,
  })
  reservedQuantity!: number;
}
