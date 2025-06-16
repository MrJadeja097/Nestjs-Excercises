import { ActiveRouteEntity } from 'src/active-routes/entities/activeRoute.entity';
import { RailLineEntity } from 'src/rail-lines/entities/rail-line.entity';
import { BaseCommonEntity } from 'src/utils/base.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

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

  @ManyToOne(() => RailLineEntity, (railLineEntity) => railLineEntity.id)
  @JoinColumn({
    name: 'rail_line_id',
    referencedColumnName: 'id',
  })
  railLine: number;

  @OneToMany(() => ActiveRouteEntity, (activeRoute) => activeRoute.startStation)
  startingRoutes: ActiveRouteEntity[];

  @OneToMany(() => ActiveRouteEntity, (activeRoute) => activeRoute.endStation)
  endingRoutes: ActiveRouteEntity[];
}
