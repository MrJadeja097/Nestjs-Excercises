import { AutoMap } from "@automapper/classes";

export class GeoResponseDto {
  @AutoMap()
  lat: number;

  @AutoMap()
  lng: number;
}
