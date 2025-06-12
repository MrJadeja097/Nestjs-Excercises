import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Posts } from '../entities/posts.entity';


@Injectable()
export class RemoveUserService {
  constructor(
    @InjectRepository(Posts) private postsRepository: Repository<Posts>,
  ) {}

  async remove(id: number) {
  //   const response = await this.userRepository.findOne({where: {id}});
  //   if (!response) {
  //     return new NotFoundException();
  //   }
  //   return this.userRepository.remove(response);
  }
}
