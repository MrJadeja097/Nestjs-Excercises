import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Length, Matches } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto){
  // @AutoMap()
  // @ApiProperty({ description: 'User Name', example: 'Yashrajsinh' })
  // @IsString()
  // @IsNotEmpty()
  // public name: string;

  // @AutoMap()
  // @ApiProperty({ description: 'User City.', example: 'Ahmedabad' })
  // @IsString()
  // @IsNotEmpty()
  // public city: string;

  // @AutoMap()
  // @ApiProperty({ description: 'User Mobile Number', example: '9510525822' })
  // @Length(10, 10)
  // @Matches(/^[0-9]+$/, { message: 'Mobile number must contain only digits' })
  // @IsNotEmpty()
  // public mobileNo: string;

  // @AutoMap()
  // @ApiProperty({ description: 'User email', example: 'Yashrajsinh@gmail.com' })
  // @IsString()
  // @IsNotEmpty()
  // public email: string;
}
