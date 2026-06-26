import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Outbound } from './outbound.entity';
import { Product } from '../../product/entities/product.entity';

@Entity('outbound_items')
export class OutboundItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(
    () => Outbound,
    {
      nullable: false,
    },
  )
  @JoinColumn({
    name: 'outbound_id',
  })
  outbound!: Outbound;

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