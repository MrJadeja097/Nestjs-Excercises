import { AutoMap } from "@automapper/classes";
import { GeoResponseDto } from "./geoRespopnse.dto";

export class AddressResponseDto {

  @AutoMap()
  street: string;

  @AutoMap()
  suite: string;

  @AutoMap()
  city: string;

  @AutoMap()
  zipcode: number;

  @AutoMap()
  geo: GeoResponseDto;
}