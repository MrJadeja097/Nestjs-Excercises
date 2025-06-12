import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntityClass } from './base.entity';
import { Posts } from '../../posts/entities/posts.entity';

@Entity({ name: 'user' })
export class User extends BaseEntityClass {
  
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

  @OneToMany(() => Posts, (posts) => posts.userId)
  posts: Posts[]
}
