import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('warehouses')
export class Warehouse {
  @PrimaryGeneratedColumn()
  id!: number;

  // Warehouse code
  @Column({
    unique: true,
  })
  code!: string;

  // Warehouse name
  @Column()
  name!: string;

  // Warehouse address
  @Column({
    nullable: true,
  })
  address!: string;

  // Active / inactive
  @Column({
    default: true,
  })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}