import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';
import { CreateAddressDto } from './createAddress.dto';
import { CreateCompanyDto } from './createCompany.dto';
import { AutoMap } from '@automapper/classes';

export class createUserDto {
  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  id: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  username: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  email: string;

  @ApiProperty({ required: true, type: () => CreateAddressDto })
  @AutoMap()
  address: CreateAddressDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  phone: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  website: string;

  @ApiProperty({ required: true, type: () => CreateCompanyDto })
  @AutoMap()
  company: CreateCompanyDto;
}
