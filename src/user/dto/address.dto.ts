import { AutoMap } from "@automapper/classes";
import { GeoDto } from "./geo.dto";

export class AddressDto {

  @AutoMap()
  street: string;

  @AutoMap()
  suite: string;

  @AutoMap()
  city: string;

  @AutoMap()
  zipcode: number;

  @AutoMap()
  geo: GeoDto
}