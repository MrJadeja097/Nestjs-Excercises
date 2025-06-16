import { ActiveRouteEntity } from "src/active-routes/entities/activeRoute.entity";
import { BaseCommonEntity } from "src/utils/base.entity";
import { Column, Entity, ManyToOne, OneToMany, OneToOne } from "typeorm";

export enum StaffRole{
    ADMIN = 'ADMIN',
    MANAGEMENT = 'MANAGEMENT',
    DRIVER = 'DRIVER',
    BACK_GUARD = 'BACK_GUARD',
}

@Entity()
export class StaffEntity extends BaseCommonEntity {

    @Column({type: 'varchar' })
    firstName: string

    @Column({type: 'varchar' })
    lastName: string

    @Column({type: 'varchar' })
    mobileNumber: string

    @Column({type: 'varchar' })
    email: string

    @Column({type: 'text',  nullable:true })
    Address: string

    @Column({type: 'varchar' })
    city: string

    @Column({type: 'enum', enum: StaffRole})
    role: StaffRole

    @OneToOne(()=> ActiveRouteEntity, (activeRoute) => activeRoute.driver)
    activeRouteDriver : ActiveRouteEntity;

    @OneToOne(()=> ActiveRouteEntity, (activeRoute) => activeRoute.back_guard)
    activeRouteBackGuard : ActiveRouteEntity;
}
