import { Injectable } from '@nestjs/common';
import { CreateRouteDto } from './dto/Routes Request Dtos/create-route.dto';
import { UpdateRouteDto } from './dto/Routes Request Dtos/update-route.dto';


@Injectable()
export class ActiveRoutesService {
  create(createRouteDto: CreateRouteDto) {
    return 'This action adds a new route';
  }

  findAll() {
    return `This action returns all routes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} route`;
  }

  update(id: number, updateRouteDto: UpdateRouteDto) {
    return `This action updates a #${id} route`;
  }

  remove(id: number) {
    return `This action removes a #${id} route`;
  }
}
