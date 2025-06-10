import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateGeoDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  lat: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  lng: number;
}