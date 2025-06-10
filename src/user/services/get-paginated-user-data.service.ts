import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ResponseUserDto } from '../dto/responseUser.dto';
import { GetRequestUsers } from '../utils/GetRequesrUsers';
import { UserDto } from '../dto/user.dto';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UserResponseDto } from '../dto/response Dtos/userResponse.dto';

@Injectable()
export class GetPaginatedUserDataService {
  constructor(@Inject(getMapperToken()) private mapper: Mapper){}
      async getPaginatedUsers(page : number, limit : number): Promise<ResponseUserDto[] | HttpException> {
        try {
          const data: ResponseUserDto[] | HttpException =
            await GetRequestUsers<ResponseUserDto[]>(undefined, page, limit);
    
          if (data instanceof HttpException) {
            return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
          }
          let allUserData: ResponseUserDto[] = [];
          data.forEach((element) => {
            let userResponses = this.mapper.map(element, UserDto, UserResponseDto)
            
            allUserData.push(userResponses);
          });
          return allUserData;
        } catch (error) {
          return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
        }
      }
}
