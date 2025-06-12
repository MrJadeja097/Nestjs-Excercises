import {
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export class BaseEntityClass {

  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP()' })
  public createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP()' })
  public updatedAt!: Date;

//   @DeleteDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP(6)' })
//   public deletedAt!: Date;
}