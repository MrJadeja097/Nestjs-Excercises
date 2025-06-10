import { AutoMap } from "@automapper/classes";

export class GeoDto {
  @AutoMap()
  lat: number;

  @AutoMap()
  lng: number;
}
