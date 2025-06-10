import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ResponseUserDto } from '../dto/responseUser.dto';
import { GetRequestUsers } from '../utils/GetRequesrUsers';
import { UserDto } from '../dto/user.dto';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';
import { UserResponseDto } from '../dto/response Dtos/userResponse.dto';
import { CustomeUserResponseDto } from '../dto/response Dtos/customeResponse.dto';

@Injectable()
export class GetAllUserService {
    constructor(@Inject(getMapperToken()) private readonly mapper: Mapper) {}
  
  async getAllUsers(): Promise<ResponseUserDto[] | HttpException> {
    try {
      const data: ResponseUserDto[] | HttpException =
        await GetRequestUsers<ResponseUserDto[]>();

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let allUserData: ResponseUserDto[] = [];
      data.forEach((element) => {
        // let userResponses = new UserDto();

        // userResponses.email = element.email;
        // userResponses.id = element.id;
        // userResponses.name = element.name;
        // userResponses.phone = element.phone;
        // userResponses.username = element.username;
        // userResponses.website = element.website;

        // let responseGeoDto = new GeoDto();
        // responseGeoDto.lat = element.address.geo.lat;
        // responseGeoDto.lng = element.address.geo.lng;

        // let respponseAddressDto = new AddressDto();
        // respponseAddressDto.city = element.address.city;
        // respponseAddressDto.street = element.address.street;
        // respponseAddressDto.suite = element.address.suite;
        // respponseAddressDto.zipcode = element.address.zipcode;
        // respponseAddressDto.geo = responseGeoDto;

        // let responseCompanyDto = new CompanyDto();
        // responseCompanyDto.bs = element.company.bs;
        // responseCompanyDto.catchPhrase = element.company.catchPhrase;
        // responseCompanyDto.name = element.company.name;

        // userResponses.address = respponseAddressDto;
        // userResponses.company = responseCompanyDto;

        const userResponses = this.mapper.map(element, UserDto, CustomeUserResponseDto);
        allUserData.push(userResponses);
      });
      return allUserData;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
