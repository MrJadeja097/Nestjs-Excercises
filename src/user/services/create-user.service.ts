import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { createUserDto } from '../dto/create Dtos/createUser.dto';
import { CreateUserResponseDto } from '../dto/createUserResponse.dto';
import { PostRequestUsers } from '../utils/PostRequestUsers';
import { UserDto } from '../dto/user.dto';
import { AddressDto } from '../dto/address.dto';
import { GeoDto } from '../dto/geo.dto';
import { CompanyDto } from '../dto/company.dto';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';

@Injectable()
export class CreateUserService {
  // constructor(@Inject(MAPPER_TOKEN) private readonly mapper: Mapper) {}
  constructor(@Inject(getMapperToken()) private readonly mapper: Mapper) {}
  
  async createUser(createUserBody: createUserDto) {
    try {
      // let createUserBodyMap = new UserDto();

      // createUserBodyMap.email = createUserBody.email;
      // createUserBodyMap.id = createUserBody.id;
      // createUserBodyMap.name = createUserBody.name;
      // createUserBodyMap.phone = createUserBody.phone;
      // createUserBodyMap.username = createUserBody.username;
      // createUserBodyMap.website = createUserBody.website;

      // let createGeoDtoMap = new GeoDto();
      // createGeoDtoMap.lat = createUserBody.address.geo.lat;
      // createGeoDtoMap.lng = createUserBody.address.geo.lng;

      // let createAddressDtoMap = new AddressDto();
      // createAddressDtoMap.city = createUserBody.address.city;
      // createAddressDtoMap.street = createUserBody.address.street;
      // createAddressDtoMap.suite = createUserBody.address.suite;
      // createAddressDtoMap.zipcode = createUserBody.address.zipcode;
      // createAddressDtoMap.geo = createGeoDtoMap;

      // let createCompanyDtoMap = new CompanyDto();
      // createCompanyDtoMap.bs = createUserBody.company.bs;
      // createCompanyDtoMap.catchPhrase = createUserBody.company.catchPhrase;
      // createCompanyDtoMap.name = createUserBody.company.name;

      // createUserBodyMap.address = createAddressDtoMap;
      // createUserBodyMap.company = createCompanyDtoMap;

      const createUserBodyMap = this.mapper.map(createUserBody, UserDto, createUserDto);
      
      console.log(createUserBodyMap);
      
      const data: CreateUserResponseDto | HttpException =
        await PostRequestUsers<CreateUserResponseDto, createUserDto>(
          createUserBodyMap,
        );


      if (data instanceof HttpException) {
        return new HttpException(
          'Error while creating User.',
          HttpStatus.BAD_REQUEST,
        );
      }

      data['message'] = 'user Created Successfully.';

      const createUserResponse = new CreateUserResponseDto();
      createUserResponse.id = data.id;
      createUserResponse.message = data.message;

      return createUserResponse;
    } catch (error) {
      console.log(error);

      return new HttpException(
        'Error while creating User.',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
