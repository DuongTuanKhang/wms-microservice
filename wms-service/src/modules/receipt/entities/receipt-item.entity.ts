import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Receipt } from './receipt.entity';
import { Product } from '../../product/entities/product.entity';

@Entity('receipt_items')
export class ReceiptItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(
    () => Receipt,
    {
      nullable: false,
    },
  )
  @JoinColumn({
    name: 'receipt_id',
  })
  receipt!: Receipt;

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

  @Column()
  quantity!: number;
}