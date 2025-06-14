import { Injectable } from '@nestjs/common';
import { CreateStationDto } from './dto/Station Request Dtos/create-station.dto';
import { UpdateStationDto } from './dto/Station Request Dtos/update-station.dto';

@Injectable()
export class StationsService {
  create(createStationDto: CreateStationDto) {
    return 'This action adds a new station';
  }

  findAll() {
    return `This action returns all stations`;
  }

  findOne(id: number) {
    return `This action returns a #${id} station`;
  }

  update(id: number, updateStationDto: UpdateStationDto) {
    return `This action updates a #${id} station`;
  }

  remove(id: number) {
    return `This action removes a #${id} station`;
  }
}
