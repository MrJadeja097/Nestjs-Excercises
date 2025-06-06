import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsInt, IsNotEmpty, IsNumber, IsString } from 'class-validator';

class geoDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  lat: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  lng: number;
}

class addressDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  'street': string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  'suite': string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  'city': string;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  'zipcode': number;

  @ApiProperty({ required: true, type: () => geoDto })
  'geo': geoDto;
}

class companyDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  catchPhrase: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  bs: string;
}

export class UserDto {
  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  'id': number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  'name': string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  'username': string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  'email': string;

  @ApiProperty({ required: true, type: () => addressDto })
  address: addressDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  'phone': number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  'website': string;

  @ApiProperty({ required: true, type: () => companyDto })
  'company': companyDto;
}
