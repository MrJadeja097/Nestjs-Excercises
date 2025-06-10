import { AutoMap } from '@automapper/classes';
import { AddressDto } from './address.dto';
import { CompanyDto } from './company.dto';

export class UserDto {
  @AutoMap()
  id: number;

  @AutoMap()
  name: string;

  @AutoMap()
  username: string;

  @AutoMap()
  email: string;

  @AutoMap()
  address: AddressDto;

  @AutoMap()
  phone: number;

  @AutoMap()
  website: string;
  
  @AutoMap()
  company: CompanyDto;
}
