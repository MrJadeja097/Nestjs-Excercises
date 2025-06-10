import { Mapper, MappingProfile, createMap } from "@automapper/core";
import { AutomapperProfile, InjectMapper } from "@automapper/nestjs";
import { Injectable } from "@nestjs/common";
import { AddressDto } from "../dto/address.dto";
import { CompanyDto } from "../dto/company.dto";
import { GeoDto } from "../dto/geo.dto";
import { UserDto } from "../dto/user.dto";
import { UserResponseDto } from "../dto/response Dtos/userResponse.dto";
import { AddressResponseDto } from "../dto/response Dtos/addressResponse.dto";
import { GeoResponseDto } from "../dto/response Dtos/geoRespopnse.dto";
import { CompanyResponseDto } from "../dto/response Dtos/companyResponse.dto";
import { CustomeUserResponseDto } from "../dto/response Dtos/customeResponse.dto";
import { createUserDto } from "../dto/create Dtos/createUser.dto";
import { CreateAddressDto } from "../dto/create Dtos/createAddress.dto";
import { CreateGeoDto } from "../dto/create Dtos/createGeo.dto";
import { CreateCompanyDto } from "../dto/create Dtos/createCompany.dto";

Injectable()
export class AutoMapperProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }
  get profile(): MappingProfile {
  
    return (mapper) => {
      createMap(mapper, UserDto, UserResponseDto );
      createMap(mapper, AddressDto, AddressResponseDto );
      createMap(mapper, GeoDto, GeoResponseDto );
      createMap(mapper, CompanyDto,  CompanyResponseDto);
      createMap(mapper, UserDto,  CustomeUserResponseDto);
      createMap(mapper, UserDto,  createUserDto);
      createMap(mapper, AddressDto,  CreateAddressDto);
      createMap(mapper, GeoDto,  CreateGeoDto);
      createMap(mapper, CompanyDto,  CreateCompanyDto);
    };
  }
}