import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponseUserDto } from '../dto/responseUser.dto';
import { GetRequestUsers } from '../utils/GetRequesrUsers';

@Injectable()
export class GetUserByIdService {
     async getUserById(id : number): Promise<ResponseUserDto | HttpException> {
        try {
          const data: ResponseUserDto | HttpException =
            await GetRequestUsers<ResponseUserDto>(id);
    
          if (data instanceof HttpException) {
            return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
          }
            let userResponses = new ResponseUserDto();
    
            userResponses.email = data.email;
            userResponses.id = data.id;
            userResponses.name = data.name;
            userResponses.phone = data.phone;
            userResponses.username = data.username;
            userResponses.website = data.website;
            userResponses.address.city = data.address.city;
            userResponses.address.geo = data.address.geo;
            userResponses.address.street = data.address.street;
            userResponses.address.suite = data.address.suite;
            userResponses.address.zipcode = data.address.zipcode;
            userResponses.address.geo.lat = data.address.geo.lat;
            userResponses.address.geo.lng = data.address.geo.lng;
            userResponses.company.bs = data.company.bs;
            userResponses.company.catchPhrase = data.company.catchPhrase;
            userResponses.company.name = data.company.name;
    
          return userResponses;
        } catch (error) {
          return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
        }
      }
}
