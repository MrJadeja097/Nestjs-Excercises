import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString } from "class-validator";
import { CreateGeoDto } from "./createGeo.dto";

export class CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  street: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  suite: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  city: string;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  zipcode: number;

  @ApiProperty({ required: true, type: () => CreateGeoDto })
  geo: CreateGeoDto;
}