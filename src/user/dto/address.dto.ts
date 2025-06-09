import { GeoDto } from "./geo.dto";

export class AddressDto {

  street: string;

  suite: string;

  city: string;

  zipcode: number;

  geo: GeoDto = new GeoDto();
}