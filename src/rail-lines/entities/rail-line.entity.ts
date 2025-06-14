import { StationEntity } from 'src/stations/entities/station.entity';
import { BaseCommonEntity } from 'src/utils/base.entity';
import { Collection, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'raillines' })
export class RailLineEntity extends BaseCommonEntity {
  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
  })
  name: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @ManyToOne(() => StationEntity, (stationEntity) => stationEntity.id)
  @JoinColumn({
    name: 'start_station_id',
    referencedColumnName: 'id',
  })
  startStation: StationEntity;

  @ManyToOne(() => StationEntity, (stationEntity) => stationEntity.id)
  @JoinColumn({
    name: 'end_station_id',
    referencedColumnName: 'id',
  })
  endStation: StationEntity;

  @Column({type: 'float'})
  length: number;

  @Column({
    type: 'integer',
    default: 0,
  })
  totalStations: number;

  @Column({
    type: 'boolean',
    default: true,
  })
  isActive: boolean;
}
