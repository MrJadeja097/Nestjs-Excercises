import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ResponseUserDto } from '../dto/responseUser.dto';
import { GetRequestUsers } from '../utils/GetRequesrUsers';

@Injectable()
export class GetPaginatedUserDataService {
      async getPaginatedUsers(page : number, limit : number): Promise<ResponseUserDto[] | HttpException> {
        try {
          const data: ResponseUserDto[] | HttpException =
            await GetRequestUsers<ResponseUserDto[]>(undefined, page, limit);
    
          if (data instanceof HttpException) {
            return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
          }
          let allUserData: ResponseUserDto[] = [];
          data.forEach((element) => {
            let userResponses = new ResponseUserDto();
    
            userResponses.email = element.email;
            userResponses.id = element.id;
            userResponses.name = element.name;
            userResponses.phone = element.phone;
            userResponses.username = element.username;
            userResponses.website = element.website;
            userResponses.address.city = element.address.city;
            userResponses.address.geo = element.address.geo;
            userResponses.address.street = element.address.street;
            userResponses.address.suite = element.address.suite;
            userResponses.address.zipcode = element.address.zipcode;
            userResponses.address.geo.lat = element.address.geo.lat;
            userResponses.address.geo.lng = element.address.geo.lng;
            userResponses.company.bs = element.company.bs;
            userResponses.company.catchPhrase = element.company.catchPhrase;
            userResponses.company.name = element.company.name;
    
            allUserData.push(userResponses);
          });
          return allUserData;
        } catch (error) {
          return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
        }
      }
}
