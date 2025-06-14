import { PartialType } from '@nestjs/mapped-types';
import { CreateRailLineDto } from './create-rail-line.dto';

export class UpdateRailLineDto extends PartialType(CreateRailLineDto) {}
