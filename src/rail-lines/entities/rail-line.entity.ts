import { ActiveRouteEntity } from 'src/active-routes/entities/activeRoute.entity';
import { StationEntity } from 'src/stations/entities/station.entity';
import { BaseCommonEntity } from 'src/utils/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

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
  startStation: number;

  @ManyToOne(() => StationEntity, (stationEntity) => stationEntity.id)
  @JoinColumn({
    name: 'end_station_id',
    referencedColumnName: 'id',
  })
  endStation: number;

  @Column({type: 'float'})
  totalLength: number;

  @Column({
    type: 'integer',
    default: 0,
  })
  totalStations: number;

  @Column({
    type: 'boolean',
    default: false,
  })
  isActive: boolean;

  @OneToMany(()=> ActiveRouteEntity, (activeRoutes) => activeRoutes.railLineId)
  activeRoutes: ActiveRouteEntity[]
}
