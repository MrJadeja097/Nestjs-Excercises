import { CreateCityDto } from './create-city.dto';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateCityDto extends PartialType(CreateCityDto) {}
