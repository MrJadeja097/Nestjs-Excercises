import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntityClass } from './base.entity';
import { Posts } from './posts.entity';

@Entity({ name: 'user' })
export class User extends BaseEntityClass {
  @OneToMany(() => Posts, (posts) => posts.user)
  @PrimaryGeneratedColumn()
  id: number;

  @Column({})
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', length: 55 })
  city: string;

  @Column({ type: 'varchar', length: 10 })
  mobileNo: string;
}
