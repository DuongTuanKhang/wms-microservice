import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Warehouse } from '../../warehouse/entities/warehouse.entity';

@Entity('receipts')
export class Receipt {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    unique: true,
  })
  receiptCode!: string;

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

  @CreateDateColumn()
  createdAt!: Date;
}