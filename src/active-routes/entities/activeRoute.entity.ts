import { AutoMap } from '@automapper/classes';
import { RailLineEntity } from 'src/rail-lines/entities/rail-line.entity';
import { StaffEntity } from 'src/staff/entities/staff.entity';
import { StationEntity } from 'src/stations/entities/station.entity';
import { TrainEntity } from 'src/trains/entities/train.entity';
import { BaseCommonEntity } from 'src/utils/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';

@Entity()
export class ActiveRouteEntity extends BaseCommonEntity {
  @Column({ type: 'varchar', length: 15 })
  @AutoMap()
  public name: string;

  @ManyToOne(
    () => StationEntity,
    (stationEntity) => stationEntity.startingRoutes,
  )
  @JoinColumn({
    name: 'start_station_id',
    referencedColumnName: 'id',
  })
  @AutoMap()
  public startStation: number;

  @ManyToOne(() => StationEntity, (stationEntity) => stationEntity.endingRoutes)
  @JoinColumn({
    name: 'end_station_id',
    referencedColumnName: 'id',
  })
  @AutoMap()
  public endStation: number;

  @Column({ nullable: true })
  @AutoMap()
  public total_length: number; // IN KM

  @Column({ nullable: true })
  @AutoMap()
  public totla_time: number; // In Minutes

  @Column({ type: 'int', array: true, nullable: true })
  @AutoMap()
  public stations_included: number[];

  @OneToOne(() => StaffEntity, (staffEntity) => staffEntity.activeRouteDriver)
  @JoinColumn({
    name: 'driver_id',
    referencedColumnName: 'id',
  })
  @AutoMap()
  public driver: number;

  @OneToOne(
    () => StaffEntity,
    (staffEntity) => staffEntity.activeRouteBackGuard,
  )
  @JoinColumn({
    name: 'back_guard_id',
    referencedColumnName: 'id',
  })
  @AutoMap()
  public back_guard: number;

  @OneToOne(() => TrainEntity, (trainEntity) => trainEntity.activeRoute)
  @JoinColumn({
    name: 'train_id',
    referencedColumnName: 'id',
  })
  @AutoMap()
  public trainId: number;

  @ManyToOne(
    () => RailLineEntity,
    (railLineEntity) => railLineEntity.activeRoutes,
  )
  @JoinColumn({
    name: 'railLine_id',
    referencedColumnName: 'id',
  })
  @AutoMap()
  public railLineId: number;
}
