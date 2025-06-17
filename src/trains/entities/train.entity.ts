import { number } from "joi";
import { ActiveRouteEntity } from "src/active-routes/entities/activeRoute.entity";
import { BaseCommonEntity } from "src/utils/base.entity";
import { Column, OneToMany, OneToOne, JoinColumn, Entity } from 'typeorm';

export enum TrainStatus{
    ACTIVE = 'ACTIVE',
    GROUNDED = 'GROUNDED',
    UNDER_MAINTENANCE = 'UNDER_MAINTENANCE',
    ON_ACTIVEROUTE = 'ON_ACTIVEROUTE',
}

@Entity()
export class TrainEntity extends BaseCommonEntity{

    @Column({type:'varchar', length: 30})
    name: string

    @Column({type: 'text', nullable: true})
    description: string

    @Column({type: 'enum', enum: TrainStatus, default:TrainStatus.ACTIVE})
    status: TrainStatus

    @Column({type: 'int',  unsigned: true})
    total_coaches : number;

    @Column({type: 'int',  unsigned: true})
    top_speed: number;

    @OneToOne(() => ActiveRouteEntity, (activeRoute) => activeRoute.trainId)
    @JoinColumn({
        name: 'activeRoute_id',
        referencedColumnName : 'id'
    })
    activeRoute = number;
}
