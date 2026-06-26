import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Warehouse } from '../../warehouse/entities/warehouse.entity';

@Entity('outbounds')
export class Outbound {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    unique: true,
  })
  outboundCode!: string;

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