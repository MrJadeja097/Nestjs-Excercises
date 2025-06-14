import { Injectable } from '@nestjs/common';
import { CreateRailLineDto } from './dto/Rail-Lines Request Dto/create-rail-line.dto';
import { UpdateRailLineDto } from './dto/Rail-Lines Request Dto/update-rail-line.dto';

@Injectable()
export class RailLinesService {
  create(createRailLineDto: CreateRailLineDto) {
    return 'This action adds a new railLine';
  }

  findAll() {
    return `This action returns all railLines`;
  }

  findOne(id: number) {
    return `This action returns a #${id} railLine`;
  }

  update(id: number, updateRailLineDto: UpdateRailLineDto) {
    return `This action updates a #${id} railLine`;
  }

  remove(id: number) {
    return `This action removes a #${id} railLine`;
  }
}
