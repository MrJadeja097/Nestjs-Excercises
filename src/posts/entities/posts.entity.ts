import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BaseEntityClass } from '../../users/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { AutoMap } from '@automapper/classes';
import { id } from 'ethers';

@Entity({ name: 'posts' })
export class Posts extends BaseEntityClass {

  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column({ unique: true })
  title: string;

  @AutoMap()
  @Column({ type: 'varchar', length: 55 })
  body: string;

  @AutoMap()
  @ManyToOne(() => User, (user) => user.posts)
  @JoinColumn({name:'userId'})
  userId: User //| number;
}
