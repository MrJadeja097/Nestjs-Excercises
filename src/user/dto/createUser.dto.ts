import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsInt, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { CreateAddressDto } from './createAddress.dto';
import { CreateCompanyDto } from './createCompany.dto';

export class createUserDto {
  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  id: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  username: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  email: string;

  @ApiProperty({ required: true, type: () => CreateAddressDto })
  address: CreateAddressDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  phone: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  website: string;

  @ApiProperty({ required: true, type: () => CreateCompanyDto })
  company: CreateCompanyDto;
}
