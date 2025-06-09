import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { createUserDto } from '../dto/createUser.dto';
import { CreateUserResponseDto } from '../dto/createUserResponse.dto';
import { PostRequestUsers } from '../utils/PostRequestUsers';
import { UserDto } from '../dto/user.dto';

@Injectable()
export class CreateUserService {
      async createUser(createUserBody: createUserDto) {
        try {

          let createUserBodyMap = new UserDto();
    
            createUserBodyMap.email = createUserBody.email;
            createUserBodyMap.id = createUserBody.id;
            createUserBodyMap.name = createUserBody.name;
            createUserBodyMap.phone = createUserBody.phone;
            createUserBodyMap.username = createUserBody.username;
            createUserBodyMap.website = createUserBody.website;
            createUserBodyMap.address.city = createUserBody.address.city;
            createUserBodyMap.address.geo = createUserBody.address.geo;
            createUserBodyMap.address.street = createUserBody.address.street;
            createUserBodyMap.address.suite = createUserBody.address.suite;
            createUserBodyMap.address.zipcode = createUserBody.address.zipcode;
            createUserBodyMap.address.geo.lat = createUserBody.address.geo.lat;
            createUserBodyMap.address.geo.lng = createUserBody.address.geo.lng;
            createUserBodyMap.company.bs = createUserBody.company.bs;
            createUserBodyMap.company.catchPhrase = createUserBody.company.catchPhrase;
            createUserBodyMap.company.name = createUserBody.company.name;
          
            console.log("HELLOOOOOOOOOO");
            
          const data: CreateUserResponseDto | HttpException = await PostRequestUsers<CreateUserResponseDto,createUserDto>(createUserBodyMap);
    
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
