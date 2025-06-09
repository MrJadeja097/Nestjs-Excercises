
import { AddressDto } from './address.dto';
import { CompanyDto } from './company.dto';

export class ResponseUserDto {

  id: number;

  name: string;


  username: string;


  email: string;

  address: AddressDto = new AddressDto();


  phone: number;


  website: string;

  company: CompanyDto = new CompanyDto();
}
