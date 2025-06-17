import { AutoMap } from '@automapper/classes';
import { AutomapperModule } from '@automapper/nestjs';

import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export class BaseCommonEntity {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP()',
  })
  public createdAt!: Date;

  @AutoMap()
  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP()',
  })
  public updatedAt!: Date;

  //   @DeleteDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP(6)' })
  //   public deletedAt!: Date;

  @AutoMap()
  @Column({ type: 'boolean', default: 0 })
  isDeleted: boolean;
}
