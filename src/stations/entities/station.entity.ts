import { RailLineEntity } from 'src/rail-lines/entities/rail-line.entity';
import { BaseCommonEntity } from 'src/utils/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class StationEntity extends BaseCommonEntity {
  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
  })
  name: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 8,
    nullable: true,
  })
  latitude: number;

  @Column({
    type: 'decimal',
    precision: 11,
    scale: 8,
    nullable: true,
  })
  longitude: number;

  @ManyToOne(() => RailLineEntity)
  @JoinColumn({
    name: 'rail_line_id',
    referencedColumnName: 'id',
  })
  railLine: RailLineEntity;
}
