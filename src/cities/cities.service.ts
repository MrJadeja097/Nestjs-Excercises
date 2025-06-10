import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { Repository } from 'typeorm';
import { City } from './entities/city.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CityDto } from './dto/cityMain.dto';
import { boolean } from 'joi';

@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(City)
    private cityRepository: Repository<City>,
  ) {}

  async create(createCityDto: CreateCityDto) {

    const mapCreateCityDto = new CityDto();
    mapCreateCityDto.name = createCityDto.name;
    mapCreateCityDto.description = createCityDto.description;
    mapCreateCityDto.active = createCityDto.active;

    const city = this.cityRepository.create(mapCreateCityDto);

    return await this.cityRepository.save(city);
  }

  async findAll() {
    return await this.cityRepository.find();
  }

  async findOne(id: number) {
    return await this.cityRepository.findOne({ where: { id } });
  }

  async update(id: number, updateCityDto: UpdateCityDto) {
    const city = await this.cityRepository.findOne({ where: { id } });

    if (!city) {
      return new NotFoundException();
    }

    city.name = updateCityDto.name ? updateCityDto.name : city.name;
    city.description = updateCityDto.description ? updateCityDto.description : city.description;
    city.active = updateCityDto.active==false ? updateCityDto.active : city.active;

    return await this.cityRepository.save(city);
  }

  async remove(id: number) {
    const city = await this.cityRepository.findOne({ where: { id } });

    if (!city) {
      return new NotFoundException();
    }

    return await this.cityRepository.remove(city);
  }
}
