import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class TodoDto {
  @IsInt()
  @ApiProperty()
  @IsNotEmpty()
  userId: number;

  @IsInt()
  @ApiProperty()
  @IsNotEmpty()
  id: number;

  @IsString()
  @ApiProperty()
  @IsNotEmpty()
  title: string;

  @IsBoolean()
  @ApiProperty()
  @IsNotEmpty()
  completed: boolean;
}
