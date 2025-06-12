import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BaseEntityClass } from './base.entity';
import { User } from './user.entity';

@Entity({ name: 'posts' })
export class Posts extends BaseEntityClass {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.id)
  user: number;

  @Column({ unique: true })
  title: string;

  @Column({ type: 'varchar', length: 55 })
  body: string;
}
