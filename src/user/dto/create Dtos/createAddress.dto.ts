import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString } from "class-validator";
import { CreateGeoDto } from "./createGeo.dto";
import { AutoMap } from "@automapper/classes";

export class CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  street: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  suite: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  city: string;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  zipcode: number;

  @ApiProperty({ required: true, type: () => CreateGeoDto })
  @AutoMap()
  geo: CreateGeoDto;
}