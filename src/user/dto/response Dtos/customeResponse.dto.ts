import { AutoMap } from '@automapper/classes';
import { AddressResponseDto } from './addressResponse.dto';
import { CompanyResponseDto } from './companyResponse.dto';

export class CustomeUserResponseDto {
//   @AutoMap()
  id: number;

//   @AutoMap()
  name: string;

//   @AutoMap()
  username: string;

  @AutoMap()
  email: string;

  @AutoMap()
  address: AddressResponseDto;

  @AutoMap()
  phone: number;

  @AutoMap()
  website: string;
  
  @AutoMap()
  company: CompanyResponseDto;
}
